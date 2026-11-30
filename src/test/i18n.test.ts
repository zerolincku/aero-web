import i18n from '@/i18n';

describe('i18n', () => {
  it('switches language between en and zh-CN and syncs html lang', async () => {
    await i18n.changeLanguage('zh-CN');
    expect(i18n.t('nav.dashboard')).toBe('仪表盘');
    expect(document.documentElement.lang).toBe('zh-CN');

    await i18n.changeLanguage('en');
    expect(i18n.t('nav.dashboard')).toBe('Dashboard');
    expect(document.documentElement.lang).toBe('en');
  });
});

