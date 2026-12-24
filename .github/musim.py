"""Ambil tarikh perayaan dari Google Calendar Malaysia dan tulis _site/musim.json untuk logo ikut musim.
Dijalankan semasa terbit dan sekali sebulan. Kalau gagal, app guna jadual kiraan sendiri, jadi terbitan tidak pernah terhenti."""
import datetime, json, re, sys, urllib.request

URL = 'https://calendar.google.com/calendar/ical/en.malaysia%23holiday%40group.v.calendar.google.com/public/basic.ics'
CARI = {
    'cny': r'chinese new year|lunar new year',
    'fit': r'aidil ?fitri|raya puasa|eid al-?fitr',
    'adh': r'aidil ?adha|raya haji|qurban|korban|eid al-?adha',
    'ram': r'(?=.*(begin|start|first|awal))ramad(h)?an',
    'dee': r'deepavali|diwali',
    'tha': r'thaipusam',
    'wes': r'wesak|vesak',
}


def baca(teks):
    out = {k: set() for k in CARI}
    teks = re.sub(r'\r?\n[ \t]', '', teks)  # sambung baris yang dilipat
    for ev in re.findall(r'BEGIN:VEVENT(.*?)END:VEVENT', teks, re.S):
        t = re.search(r'^DTSTART[^:]*:(\d{4})(\d\d)(\d\d)', ev, re.M)
        n = re.search(r'^SUMMARY[^:]*:(.*)$', ev, re.M)
        if not t or not n:
            continue
        for k, r in CARI.items():
            if re.search(r, n.group(1), re.I):
                out[k].add('-'.join(t.groups()))
    return {k: sorted(v) for k, v in out.items() if v}


if __name__ == '__main__':
    try:
        with urllib.request.urlopen(URL, timeout=30) as r:
            d = baca(r.read().decode('utf-8'))
        if not d.get('fit'):
            raise ValueError('tiada perayaan dalam kalendar')
        with open(sys.argv[1], 'w', encoding='utf-8') as f:
            json.dump({'dari': 'google', 'pada': datetime.date.today().isoformat(), 'd': d}, f)
        print('musim.json siap:', {k: len(v) for k, v in d.items()})
    except Exception as e:  # sengaja luas: tarikh logo tak boleh halang terbitan
        print('::warning::Tarikh musim tidak diambil, app guna jadual kiraan:', e)
