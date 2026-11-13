import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';
import { Link } from 'wouter';
import { useLanguage } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">
              404 · {t("Page not found")}
            </h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            {t("This page isn't available.")}
          </p>
          <Link href="/" className="mt-4 inline-block underline">{t("Back to today")}</Link>
        </CardContent>
      </Card>
    </div>
  );
}
