import { useId } from 'react';
import type { Drink } from './menu-data';

export function CoffeeArt({ drink }: { drink: Drink }) {
  const id = useId().replace(/:/g, '');
  const hot = ['latte','cappuccino','black'].includes(drink.art);
  const dark = drink.art === 'black' || drink.art === 'icedblack';
  const cream = drink.art === 'cream';
  const sugar = drink.art === 'sugar';
  return <svg viewBox="0 0 300 170" className="h-full w-full" role="img" aria-label={'Ilustrasi ' + drink.name} preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id={id+'bg'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" stopOpacity=".32"/><stop offset="1" stopColor="#466341" stopOpacity=".08"/></linearGradient>
      <linearGradient id={id+'glass'}><stop stopColor="#fff" stopOpacity=".8"/><stop offset=".18" stopColor="#fff" stopOpacity=".12"/><stop offset=".68" stopColor="#fff" stopOpacity=".05"/><stop offset=".93" stopColor="#fff" stopOpacity=".6"/><stop offset="1" stopColor="#fff" stopOpacity=".9"/></linearGradient>
      <linearGradient id={id+'coffee'} x1="0" y1="0" x2=".8" y2="1"><stop stopColor={dark?'#75482f':'#b67b4e'}/><stop offset=".48" stopColor={dark?'#452a20':'#d5a679'}/><stop offset="1" stopColor={dark?'#38251d':'#ae754e'}/></linearGradient>
      <linearGradient id={id+'cup'}><stop stopColor="#c4b8a1"/><stop offset=".16" stopColor="#f3e8d2"/><stop offset=".52" stopColor="#fff5df"/><stop offset=".85" stopColor="#e6d6b7"/><stop offset="1" stopColor="#b6a98d"/></linearGradient>
      <linearGradient id={id+'milk'} x1="0" y1="0" x2="0" y2="1"><stop stopColor={sugar?'#f1d8a1':'#fff0d4'}/><stop offset=".5" stopColor={sugar?'#d9aa6d':'#e4c299'}/><stop offset="1" stopColor={sugar?'#a16b3f':'#d7ac7d'}/></linearGradient>
      <filter id={id+'shadow'} x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <rect width="300" height="170" fill={drink.color}/><rect width="300" height="170" fill={'url(#'+id+'bg)'}/>
    <g fill="none" stroke="#607b61" opacity=".15" strokeWidth="1.2">
      <path d="M-18 110 Q30 51 68 90 T123 139 M-22 119 Q26 62 64 98 T117 150 M-18 130 Q24 75 60 109 T110 160"/>
      <path d="M206 -12 Q230 26 266 27 T320 61 M215 -15 Q237 18 271 18 T324 51 M224 -19 Q245 9 274 9 T325 40"/>
    </g>
    <ellipse cx="153" cy="147" rx={hot?68:45} ry="9" fill="#493925" opacity=".22" filter={'url(#'+id+'shadow)'}/>
    {hot ? <g>
      <ellipse cx="151" cy="133" rx="68" ry="16" fill={'url(#'+id+'cup)'} stroke="#b5a78c" strokeWidth="1.5"/>
      <ellipse cx="151" cy="130" rx="57" ry="11" fill="none" stroke="#c2b397" strokeWidth="1"/>
      <path d="M195 66 C229 60 231 100 197 105 L190 96 C213 96 216 72 195 77Z" fill={'url(#'+id+'cup)'} stroke="#b5a78c" strokeWidth="1.5"/>
      <path d="M96 62 Q100 114 117 124 Q148 141 181 124 Q197 111 200 62Z" fill={'url(#'+id+'cup)'} stroke="#b5a78c" strokeWidth="1.5"/>
      <ellipse cx="148" cy="62" rx="52" ry="18" fill="#f5e8d0" stroke="#b5a78c" strokeWidth="1.5"/>
      <ellipse cx="148" cy="62" rx="46" ry="14" fill={'url(#'+id+'coffee)'}/>
      {!dark && <g fill="#f8e6bf" stroke="#f8e6bf" strokeLinecap="round">
        <path d="M149 72 C124 65 118 58 130 56 C140 54 146 60 149 64 C151 57 161 53 171 56 C182 61 164 68 149 72Z"/>
        <path d="M149 69 Q143 61 149 53 Q154 59 149 69Z"/>
        <path d="M133 60 Q149 65 149 69 Q158 60 167 59" fill="none" stroke="#bd8858" strokeWidth="1.5"/>
      </g>}
      <path d="M111 82 Q114 107 124 116" fill="none" stroke="#fff8e8" strokeWidth="3" opacity=".5" strokeLinecap="round"/>
      <path d="M140 37 Q134 28 143 20 M157 36 Q151 27 159 17" fill="none" stroke="#9b947b" strokeWidth="2" opacity=".45" strokeLinecap="round"/>
    </g> : <g>
      <path d="M112 42 L119 132 Q121 143 150 145 Q178 143 181 132 L188 42Z" fill="#fff" fillOpacity=".5" stroke="#a5aa91" strokeWidth="1.5"/>
      <path d="M114 48 L121 130 Q124 140 150 141 Q176 140 179 130 L186 48Z" fill={'url(#'+id+'milk)'}/>
      <path d="M114 48 Q125 50 134 61 T156 67 Q169 63 186 48 L184 78 Q173 69 162 77 T139 82 Q128 70 116 73Z" fill={'url(#'+id+'coffee)'} opacity=".93"/>
      {cream && <path d="M115 54 Q138 56 150 63 T185 55 L184 69 Q166 75 151 68 T116 69Z" fill="#f8edda"/>}
      {dark && <path d="M115 55 L122 131 Q150 146 178 131 L185 55Z" fill={'url(#'+id+'coffee)'}/>}
      <g fill="#f5e9d1" fillOpacity=".58" stroke="#fdf2dc" strokeWidth="1.2">
        <rect x="120" y="43" width="22" height="16" rx="4" transform="rotate(-15 131 51)"/>
        <rect x="142" y="39" width="22" height="16" rx="4" transform="rotate(13 153 47)"/>
        <rect x="164" y="43" width="19" height="16" rx="4" transform="rotate(-16 173 51)"/>
        <rect x="131" y="56" width="19" height="15" rx="4" transform="rotate(17 140 63)"/>
      </g>
      <path d="M114 42 L121 132 Q126 141 150 142 Q175 141 179 132 L186 42Z" fill={'url(#'+id+'glass)'} stroke="#a3a68f" strokeWidth="1.2"/>
      <ellipse cx="150" cy="42" rx="38" ry="9" fill="#e6d6b9" fillOpacity=".45" stroke="#a8aa91" strokeWidth="1.5"/>
      <ellipse cx="150" cy="42" rx="34" ry="6.5" fill="#d1aa78" fillOpacity=".55" stroke="#f2e5c8" strokeWidth="1"/>
      <path d="M119 59 L125 119" stroke="#fff7e2" strokeWidth="3" opacity=".6" strokeLinecap="round"/>
      <g transform="translate(137 91)" opacity=".76" stroke="#35634c" fill="none" strokeWidth="1.6" strokeLinecap="round">
        <path d="M1 4 Q7 0 13 4 T25 4 M1 9 Q7 5 13 9 T25 9 M1 14 Q7 10 13 14 T25 14"/>
      </g>
    </g>}
  </svg>;
}

export function EmptyOrderArt() {
  return <svg viewBox="0 0 150 112" className="h-28 w-[150px]" aria-hidden="true">
    <ellipse cx="75" cy="99" rx="47" ry="6" fill="#dce9de"/>
    <circle cx="75" cy="53" r="44" fill="#edf5ee"/>
    <path d="M48 22 Q48 17 54 17 H94 Q100 17 100 23 V89 L93 85 86 91 79 85 72 91 65 85 58 91 48 86Z" fill="#fff" stroke="#719280" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M59 35 H88 M59 44 H88 M59 53 H79" stroke="#a1b8a8" strokeWidth="3" strokeLinecap="round"/>
    <path d="M59 69 H72 M82 69 H89" stroke="#789a85" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M26 36 l3 5 6 1 -5 3 -1 6 -3 -5 -6 -1 5 -3Z M116 54 l2 4 5 1 -4 2 -1 5 -2 -4 -5 -1 4 -3Z" fill="#aac6b2"/>
  </svg>;
}
