// The visible country and national number are validated together before submission.
window.CWPhone = {
  mount(group) {
    const select = group.querySelector('select');
    const number = group.querySelector('input[type=tel]');
    const value = group.querySelector('input[type=hidden]');
    const flag = group.querySelector('.phone-current-flag');
    const code = group.querySelector('.phone-current-code');
    const lib = window.libphonenumber;
    const zh = () => document.documentElement.lang.startsWith('zh');
    function validate() {
      const raw = number.value.trim();
      const national = /^[0-9 ()-]+$/.test(raw) && !/^00/.test(raw.replace(/[ ()-]/g, ''));
      const parsed = select.value && national && lib.parsePhoneNumberFromString(raw, { defaultCountry: select.value, extract: false });
      const valid = parsed && parsed.isValid() && parsed.country === select.value;
      value.value = valid ? parsed.number : '';
      number.setCustomValidity(raw && !valid ? (zh() ? '请填写所选国家或地区的本地号码，省略国际区号。' : 'Enter a valid national number for the selected country, without the international code.') : '');
      return value.value;
    }
    function update() {
      const iso = select.value;
      flag.hidden = !iso;
      flag.className = 'phone-current-flag phone-flag flag-' + iso.toLowerCase();
      code.textContent = iso ? '+' + lib.getCountryCallingCode(iso) : (zh() ? '选择区号' : 'Select code');
      number.disabled = !iso;
      validate();
    }
    function translate() {
      const previous = select.value;
      const locale = zh() ? 'zh-CN' : 'en';
      const names = new Intl.DisplayNames(locale, {type: 'region'});
      const codes = lib.getCountries().sort((a,b) => names.of(a).localeCompare(names.of(b), locale));
      select.replaceChildren(new Option(zh() ? '选择国家或地区' : 'Choose country or region', ''));
      select.options[0].disabled = true;
      for (const iso of codes) {
        const dial = '+' + lib.getCountryCallingCode(iso);
        const option = new Option('', iso);
        const icon = document.createElement('span');
        icon.className = 'phone-flag flag-' + iso.toLowerCase();
        icon.setAttribute('aria-hidden', 'true');
        option.append(icon, ' ' + dial + ' · ' + names.of(iso));
        select.add(option);
      }
      select.value = previous;
      select.setAttribute('aria-label', zh() ? '国家或地区电话区号（必选）' : 'Country calling code (required)');
      number.placeholder = zh() ? '本地号码' : 'National number';
      number.setAttribute('aria-label', number.placeholder);
      update();
    }
    select.addEventListener('change', () => { number.value = ''; update(); number.focus(); });
    number.addEventListener('input', validate);
    number.form.addEventListener('reset', () => queueMicrotask(update));
    translate();
    return { validate, translate };
  }
};
