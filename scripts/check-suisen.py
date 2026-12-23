"""Check the shipped title fonts against actual captions and OpenType forms."""
from pathlib import Path
from fontTools.ttLib import TTFont
from suisen_display import PHRASES

root = Path(__file__).resolve().parents[1]
titles = (root/'tests/suisen-headings.txt').read_text(encoding='utf-8').splitlines()
for family in ('Suisen','Shako'):
    with TTFont(root/'tactical-map'/(family.lower()+'.woff')) as font:
        cmap = font.getBestCmap()
        missing = sorted(set(''.join(titles))-set(map(chr,cmap)))
        if missing:
            raise ValueError(f'{family} lacks {"".join(missing)}')
        table = font['GSUB'].table
        feature = next(f.Feature for f in table.FeatureList.FeatureRecord if f.FeatureTag=='ss01')
        records = [sub.ligatures for i in feature.LookupListIndex
                   for sub in table.LookupList.Lookup[i].SubTable]
        for index,word in enumerate(PHRASES):
            first,*rest = (cmap[ord(c)] for c in word)
            if not any(lig.Component==rest and lig.LigGlyph==f'headline{index:02d}'
                       for groups in records for lig in groups.get(first,())):
                raise ValueError(f'{family} missing ligature for {word}')
        print(f'{family}: {len(cmap)} characters, {len(titles)} captions, {len(PHRASES)} joined forms')
