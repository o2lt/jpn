window.toPhoneticTtsText = function(rawReading) {
  let s = (rawReading || '')
    // 1. Normalize （なになに） / (なになに) to なになに
    .replace(/[（(]\s*なになに\s*[）)]/g, 'なになに')
    // 2. Replace 1 or more tildes (〜, ～, 〜〜, etc.) with なになに
    .replace(/[～〜]+/g, 'なになに')
    // 3. Deduplicate adjacent なになに (e.g., from ～(なになに)～)
    .replace(/(なになに)+/g, 'なになに')
    // 4. Strip other parenthetical notes like （〜を） or (な)
    .replace(/[（(].*?[）)]/g, '')
    // 5. Convert middots to short pauses
    .replace(/・/g, '、')
    // 6. Normalize small-kana vowel extensions to ー
    .replace(/(?<=[きしちにひみりぎじぢびぴゅょゃ])ぅ/g, 'ー')
    .replace(/(?<=[かさたなはまやらわがざだばぱゃ])ぁ/g, 'ー')
    .replace(/(?<=[きしちにひみりぎじぢびぴ])ぃ/g, 'ー')
    .replace(/(?<=[けせてねへめれげぜでべぺ])ぇ/g, 'ー')
    .replace(/(?<=[こそとのほもよろをごぞどぼぽょ])ぉ/g, 'ー');

  const aVowels = /[あかさたなはまやらわがざだばぱゃぁ]/;
  const iVowels = /[いきしちにひみりぎじぢびぴぃ]/;
  const uVowels = /[うくすつぬふむゆるぐずづぶぷゅぅ]/;
  const eVowels = /[えけせてねへめれげぜでべぺぇ]/;
  const oVowels = /[おこそとのほもよろをごぞどぼぽょぉ]/;

  s = s.replace(/([ぁ-んァ-ヶー])ー+/g, (match, prev) => {
    if (aVowels.test(prev)) return `${prev}あー`;
    if (iVowels.test(prev)) return `${prev}いー`;
    if (uVowels.test(prev)) return `${prev}うー`;
    if (eVowels.test(prev)) return `${prev}えー`;
    if (oVowels.test(prev)) return `${prev}おー`;
    return `${prev}ー`;
  });

  s = s
    .replace(/ん+(?=$|[、。！？\s])/g, 'んん、')
    .replace(/ん+(?=[あいうえおなにぬねのまみむめもやゆよらりるれろわをん])/g, 'んん');

  return s.trim();
};
