"""
Importe la base d'exercices ouverte de MoveKit (https://movekit-dev.github.io/exercise-database/, données CC BY 4.0,
attribution « MoveKit, https://movekit.com ») dans `src/data/movekit.json`.

Repris : nom (anglais et français), autres noms français, description française (passée au tutoiement de NÉA :
c'est une adaptation, signalée dans l'app), muscles (ramenés aux 15 muscles de « Ton corps »), matériel, type de mouvement,
niveau, MET, poly- / mono-articulaire, unilatéral.
Pas repris : les vidéos et images de previews.movekit.com (filigranées, réservées au développement : la licence des
données ne donne aucun droit sur les médias) ni les liens vers les packs payants.

Usage : python3 -I scripts/movekit-importer.py [dossier contenant exercises.json et fr.json]
Sans dossier, les fichiers sont téléchargés.
"""
import json
import re
import sys
import urllib.request
from pathlib import Path

BASE = 'https://movekit-dev.github.io/exercise-database/data/'
SORTIE = Path(__file__).resolve().parent.parent / 'src' / 'data' / 'movekit.json'


def charger(dossier, nom, url):
    if dossier:
        return json.loads((Path(dossier) / nom).read_text(encoding='utf-8'))
    with urllib.request.urlopen(url) as r:
        return json.loads(r.read().decode('utf-8'))


# Muscles de MoveKit → muscles de « Ton corps » (lib/corps.ts). Cou et jambier antérieur : pas de zone équivalente.
MUSCLES = {
    'Adductors': ['adductors'],
    'Back': ['lats', 'upperBack'],
    'Biceps': ['biceps'],
    'Calves': ['calves'],
    'Chest': ['chest'],
    'Core': ['abs'],
    'Forearms': ['forearms'],
    'Glutes': ['glutes'],
    'Hamstrings': ['hamstrings'],
    'Lower Back': ['lowerBack'],
    'Quadriceps': ['quads'],
    'Shoulders': ['shoulders'],
    'Trapezius': ['traps'],
    'Triceps': ['triceps'],
    'Tibialis': [],
    'Neck': [],
}
NIVEAUX = {'beginner': 1, 'intermediate': 2, 'advanced': 3}

# Impératifs irréguliers (2e et 3e groupes, verbes en -eter / -ever / -ener), le reste suit « -ez » → « -e ».
IRREGULIERS = {
    'tenez': 'tiens', 'maintenez': 'maintiens', 'revenez': 'reviens', 'prenez': 'prends', 'reprenez': 'reprends',
    'descendez': 'descends', 'redescendez': 'redescends', 'tendez': 'tends', 'suspendez': 'suspends', 'partez': 'pars',
    'ouvrez': 'ouvre', 'courez': 'cours', 'jetez': 'jette', 'levez': 'lève', 'soulevez': 'soulève', 'relevez': 'relève',
    'amenez': 'amène', 'ramenez': 'ramène', 'allégez': 'allège', 'pouvez': 'peux', 'pourriez': 'pourrais', 'faites': 'fais',
    'mettez': 'mets', 'remettez': 'remets', 'permettez': 'permets', 'rendez': 'rends', 'attendez': 'attends',
    'sentez': 'sens', 'sortez': 'sors', 'dites': 'dis', 'êtes': 'es', 'avez': 'as', 'allez': 'va', 'voyez': 'vois',
    'devez': 'dois', 'voulez': 'veux', 'savez': 'sais', 'venez': 'viens', 'tordez': 'tords', 'mordez': 'mords',
    'étendez': 'étends', 'détendez': 'détends', 'répondez': 'réponds', 'perdez': 'perds', 'battez': 'bats',
    'abattez': 'abats', 'rabattez': 'rabats', 'combattez': 'combats', 'conduisez': 'conduis', 'reproduisez': 'reproduis', 'produisez': 'produis', 'réduisez': 'réduis',
    'appuyez': 'appuie', 'essuyez': 'essuie', 'pesez': 'pèse', 'achevez': 'achève', 'promenez': 'promène',
}
EXCEPTIONS = {'chez', 'assez', 'nez', 'rez'}
ACCORD = {  # « votre » → ton / ta selon le nom qui suit (féminins rencontrés dans les descriptions)
    'tête': 'ta', 'jambe': 'ta', 'main': 'ta', 'hanche': 'ta', 'poitrine': 'ta', 'colonne': 'ta', 'cheville': 'ta',
    'épaule': 'ta', 'nuque': 'ta', 'position': 'ta', 'respiration': 'ta', 'prise': 'ta', 'cuisse': 'ta', 'taille': 'ta',
    'charge': 'ta', 'posture': 'ta', 'amplitude': 'ta', 'force': 'ta', 'cage': 'ta', 'hauteur': 'ta', 'barre': 'ta',
}


DEUXIEME_GROUPE = {'fléchissez', 'saisissez', 'grandissez', 'fournissez', 'finissez', 'choisissez', 'ralentissez', 'raidissez', 'élargissez', 'remplissez'}


def imperatif(w):
    """« Tirez » → « Tire », « Fléchissez » → « Fléchis », « Tenez » → « Tiens »."""
    bas = w.lower()
    if bas in EXCEPTIONS:
        return w
    if bas in IRREGULIERS:
        r = IRREGULIERS[bas]
    elif bas in DEUXIEME_GROUPE:
        r = bas[:-5] + 'is'
    else:
        r = bas[:-2] + 'e'
    return r[0].upper() + r[1:] if w[0].isupper() else r


def indicatif(w):
    """« (vous) tirez » → « (tu) tires », « (vous) fléchissez » → « (tu) fléchis », « (vous) tenez » → « (tu) tiens »."""
    r = imperatif(w)
    if r.lower() == 'va':
        return r + 's'
    return r + 's' if r.endswith('e') else r


VERBE_SUIVANT = re.compile(r'^\w+(er|ir|re|ant|et|ait|ent|ont)$')


def tutoyer(t):
    t = re.sub(r"\b([A-Za-zÀ-ÿ]+ez)-vous\b", lambda m: imperatif(m.group(1)) + '-toi', t)
    t = re.sub(r"\b([Vv])ous\s+vous\s+([a-zà-ÿ]+ez)\b", lambda m: ('T' if m.group(1) == 'V' else 't') + 'u te ' + indicatif(m.group(2)), t)
    t = re.sub(r"\b([Vv])ous\s+([a-zà-ÿ]+ez)\b", lambda m: ('T' if m.group(1) == 'V' else 't') + 'u ' + indicatif(m.group(2)), t)
    t = re.sub(r"\bfaites\b", 'fais', t)
    t = re.sub(r"\bFaites\b", 'Fais', t)
    t = re.sub(r"\b[A-Za-zÀ-ÿ]+ez\b", lambda m: imperatif(m.group(0)), t)
    t = re.sub(r"\b([Vv])otre\s+(\w+)", lambda m: ('T' if m.group(1) == 'V' else 't') + ACCORD.get(m.group(2).lower(), 'ton')[1:] + ' ' + m.group(2), t)
    t = re.sub(r"\b([Vv])os\b", lambda m: 'Tes' if m.group(1) == 'V' else 'tes', t)
    # « vous » complément : « te » devant un verbe (« pour te relever », « qui te permet »), « toi » ailleurs (« devant toi »).
    def pronom(m):
        suite = m.group(2)
        if VERBE_SUIVANT.match(suite):
            return ("t'" if suite[0].lower() in 'aeiouéèêh' else 'te ') + suite
        return 'toi' + m.group(1) + suite
    t = re.sub(r"\bvous(\s+)(\w+)", pronom, t)
    t = re.sub(r"\bvous\b", 'toi', t)
    return t


def main():
    dossier = sys.argv[1] if len(sys.argv) > 1 else None
    base = charger(dossier, 'exercises.json', BASE + 'exercises.json')
    fr = charger(dossier, 'fr.json', BASE + 'i18n/fr.json')
    tfr = fr['exercises']
    eq = fr['equipment']
    mvt = fr['movementPatterns']
    sortie = []
    for e in base['exercises']:
        f = tfr.get(e['slug'], {})
        prim = [m for x in e['primaryMuscles'] for m in MUSCLES.get(x, [])]
        sec = [m for x in e['secondaryMuscles'] for m in MUSCLES.get(x, []) if m not in prim]
        d = tutoyer(f.get('description', '').strip())
        reste = re.findall(r'\b(?:vous|votre|vos|[a-zà-ÿ]+ez)\b', d, re.I)
        reste = [r for r in reste if r.lower() not in EXCEPTIONS]
        if reste:
            print('À relire :', e['slug'], reste, file=sys.stderr)
        sortie.append({
            's': e['slug'],
            'n': f.get('name') or e['name'],
            'e': e['name'],
            'a': [a for a in f.get('aliases', []) if a.lower() != (f.get('name') or '').lower()][:3],
            'd': d,
            'p': list(dict.fromkeys(prim)),
            'q': list(dict.fromkeys(sec)),
            'm': [eq.get(x, x) for x in e['equipment']],
            'me': e['equipment'],
            'x': [mvt.get(x, x) for x in e['movementPattern']],
            'l': NIVEAUX.get(e['difficulty'], 1),
            'met': e.get('met'),
            'c': 1 if e.get('mechanic') == 'compound' else 0,
            'u': 1 if e.get('isUnilateral') else 0,
        })
    sortie.sort(key=lambda x: x['n'].lower())
    SORTIE.write_text(json.dumps({'source': 'MoveKit Open Exercise Database', 'licence': 'CC BY 4.0', 'attribution': 'MoveKit, https://movekit.com', 'exercices': sortie}, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(len(sortie), 'exercices →', SORTIE)


if __name__ == '__main__':
    main()
