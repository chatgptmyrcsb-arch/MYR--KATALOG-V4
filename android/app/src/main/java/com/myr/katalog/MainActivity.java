package com.myr.katalog;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * Katalog MYR: cangkerang Android yang buka web app dari GitHub Pages.
 * Web dikemas kini di GitHub, app ni terus dapat versi baru.
 */
public class MainActivity extends Activity {
    private static final int PICK = 41;
    private WebView web;
    private ValueCallback<Uri[]> pending;
    private boolean isTv = false;
    /** true semasa app sendiri buka skrin lain (pilih fail, link luar): bukan tekan Home */
    private boolean launching = false;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xFF000000);
        setContentView(web);
        hideBars();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        boolean tv = false;
        try {
            android.app.UiModeManager um = (android.app.UiModeManager) getSystemService(UI_MODE_SERVICE);
            tv = (um != null && um.getCurrentModeType() == android.content.res.Configuration.UI_MODE_TYPE_TELEVISION)
                    || getPackageManager().hasSystemFeature("android.software.leanback")
                    || getPackageManager().hasSystemFeature("android.hardware.type.television");
        } catch (Exception e) {
            // anggap bukan TV
        }
        isTv = tv;
        s.setUserAgentString(s.getUserAgentString() + " MYRKatalogApp" + (tv ? " MYRTV" : ""));

        web.addJavascriptInterface(new Bridge(), "MYRAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                String u = r.getUrl().toString();
                // iframe (cth lawatan kilang 360°) kekal dalam app; hanya halaman utama ke luar dibuka di browser
                if (!r.isForMainFrame()) return false;
                if (u.startsWith(BuildConfig.APP_URL) || u.startsWith("file:///android_asset/")) return false;
                try {
                    launching = true;
                    startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()));
                } catch (Exception e) {
                    // tiada app untuk buka link ni
                }
                return true;
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) v.loadUrl("file:///android_asset/offline.html");
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (pending != null) pending.onReceiveValue(null);
                pending = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                // ikut jenis yang web minta (gambar / video / lagu), bukan gambar sahaja
                java.util.ArrayList<String> types = new java.util.ArrayList<>();
                boolean audio = false;
                for (String t : p.getAcceptTypes()) {
                    for (String one : t.split(",")) {
                        String x = one.trim().toLowerCase();
                        if (x.isEmpty()) continue;
                        if (x.startsWith(".")) {
                            // sambungan fail → jenis (lagu: mp3, m4a, aac, wav, ogg, opus, flac)
                            switch (x) {
                                case ".mp3": x = "audio/mpeg"; break;
                                case ".m4a": case ".mp4a": x = "audio/mp4"; break;
                                case ".aac": x = "audio/aac"; break;
                                case ".wav": x = "audio/wav"; break;
                                case ".ogg": case ".oga": case ".opus": x = "audio/ogg"; break;
                                case ".flac": x = "audio/flac"; break;
                                default: continue;
                            }
                        }
                        if (x.startsWith("audio/")) audio = true;
                        if (!types.contains(x)) types.add(x);
                    }
                }
                if (types.isEmpty()) types.add("image/*");
                i.setType(types.size() == 1 ? types.get(0) : "*/*");
                if (types.size() > 1) i.putExtra(Intent.EXTRA_MIME_TYPES, types.toArray(new String[0]));
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, !audio);
                try {
                    launching = true;
                    startActivityForResult(Intent.createChooser(i, audio ? "Pilih lagu" : "Pilih gambar / video"), PICK);
                } catch (Exception e) {
                    pending = null;
                    cb.onReceiveValue(null);
                    return false;
                }
                return true;
            }
        });

        if (state != null) web.restoreState(state);
        else web.loadUrl(BuildConfig.APP_URL);
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == PICK && pending != null) {
            Uri[] out = null;
            if (res == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int n = data.getClipData().getItemCount();
                    out = new Uri[n];
                    for (int i = 0; i < n; i++) out[i] = data.getClipData().getItemAt(i).getUri();
                } else if (data.getData() != null) {
                    out = new Uri[]{data.getData()};
                }
            }
            pending.onReceiveValue(out);
            pending = null;
            return;
        }
        super.onActivityResult(req, res, data);
    }

    /** Keluar app (TV ke skrin utama / app lain / skrin tutup): jeda lagu & video. */
    @Override
    protected void onPause() {
        if (web != null) {
            web.evaluateJavascript("window.MYRLife&&MYRLife(false)", null);
            web.onPause();
        }
        super.onPause();
    }

    /** Masuk semula: sambung lagu sendiri, tak perlu tekan butang remote. */
    @Override
    protected void onResume() {
        super.onResume();
        launching = false;
        if (web != null) {
            web.onResume();
            web.evaluateJavascript("window.MYRLife&&MYRLife(true)", null);
        }
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.loadUrl("about:blank");
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    /** TV: tekan Home = keluar app terus (buka semula mula dari karusel). */
    @Override
    protected void onUserLeaveHint() {
        super.onUserLeaveHint();
        if (isTv && !launching) finish();
    }

    @Override
    public void onBackPressed() {
        // Tanya web app dulu: tutup detail / material / galeri. Keluar app hanya bila tiada apa terbuka.
        web.evaluateJavascript(
                "(function(){try{return window.MYRBack?(MYRBack()?'y':'n'):'x'}catch(e){return 'x'}})()",
                r -> {
                    if ("\"y\"".equals(r)) return;
                    if ("\"x\"".equals(r) && web.canGoBack()) { web.goBack(); return; }
                    finish();
                });
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    private void toast(final String msg) {
        runOnUiThread(() -> Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show());
    }

    /** Dipanggil dari web app (window.MYRAndroid). */
    public class Bridge {
        @JavascriptInterface
        public boolean isApp() {
            return true;
        }

        @JavascriptInterface
        public void saveHtml(String name, String html) {
            String safe = name.replaceAll("[\\\\/:*?\"<>|]", "-");
            byte[] bytes = html.getBytes(StandardCharsets.UTF_8);
            try {
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues cv = new ContentValues();
                    cv.put(MediaStore.MediaColumns.DISPLAY_NAME, safe);
                    cv.put(MediaStore.MediaColumns.MIME_TYPE, "text/html");
                    cv.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                    Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                    if (uri == null) throw new Exception("tiada ruang");
                    try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                        if (os == null) throw new Exception("tak boleh tulis");
                        os.write(bytes);
                    }
                    toast("Brochure disimpan dalam folder Download");
                } else {
                    File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                    File f = new File(dir, safe);
                    try (FileOutputStream os = new FileOutputStream(f)) {
                        os.write(bytes);
                    }
                    toast("Brochure disimpan: " + f.getAbsolutePath());
                }
            } catch (Exception e) {
                toast("Tak dapat simpan brochure: " + e.getMessage());
            }
        }

        @JavascriptInterface
        public void print(final String title) {
            runOnUiThread(() -> {
                try {
                    PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                    PrintDocumentAdapter a = web.createPrintDocumentAdapter(title);
                    pm.print(title, a, new PrintAttributes.Builder()
                            .setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
                } catch (Exception e) {
                    toast("Cetak tak dapat di peranti ni");
                }
            });
        }

        /** Butang "Keluar" dalam dialog web (Back di karusel). */
        @JavascriptInterface
        public void exit() {
            runOnUiThread(MainActivity.this::finish);
        }

        @JavascriptInterface
        public void reload() {
            runOnUiThread(() -> web.loadUrl(BuildConfig.APP_URL));
        }
    }
}
