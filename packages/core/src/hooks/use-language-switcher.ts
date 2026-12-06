import { useLocale } from "@workspace/i18n";
import { usePathname, useRouter } from "@workspace/i18n/navigation";
import { localeConfig } from "@workspace/i18n/routing";
import { useTransition } from "react";

export function useLanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [isPending, startTransition] = useTransition();

  const changeLanguage = (newLocale: string) => {
    if (newLocale === locale || isPending) {
      return;
    }
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  const currentConfig = localeConfig[locale as keyof typeof localeConfig];

  return {
    locale,
    currentConfig,
    isPending,
    changeLanguage,
  };
}
