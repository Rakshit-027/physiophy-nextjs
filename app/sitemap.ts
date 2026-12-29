import { MetadataRoute } from 'next';
import { clinicalSpecialitiesData } from './components/SolutionsShowcase/careData';
import { getHerHealthSlugs } from './herr-health/herHealthData';
import { getAgeWellSlugs } from './agewell-50/ageWellData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.physiophy.com';
  const now = new Date();

  // 1. Core Pages
  const corePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/pages/About`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pages/Services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pages/Contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pages/Bookappoitment`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pages/FAQ`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/media`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/physiophy-app`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/10-signs-you-need-physiotherapy-nagpur`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
  ];

  // 2. High-Intent SEO Landing Pages
  const landingPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/best-physiotherapy-clinic-nagpur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/best-physiotherapy-center-nagpur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/home-visit-physiotherapy-nagpur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/physiotherapy-clinic-near-me`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/top-physiotherapist-nagpur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/sports-physiotherapy-nagpur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/back-pain-physiotherapy-nagpur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/services/back-neck-pain-physiotherapy-nagpur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/tanvi-shah-best-physiotherapist-nagpur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/specialities`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  // 3. Clinical Speciality Pillar Pages (/specialities/[slug])
  const specialityPages: MetadataRoute.Sitemap = clinicalSpecialitiesData.map((spec) => ({
    url: `${baseUrl}/specialities/${spec.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // 4. Clinical Condition Pages (/specialities/[slug]/[conditionSlug])
  const conditionPages: MetadataRoute.Sitemap = [];
  clinicalSpecialitiesData.forEach((spec) => {
    spec.conditions.forEach((cond) => {
      conditionPages.push({
        url: `${baseUrl}/specialities/${spec.id}/${cond.slug}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    });
  });

  // 5. Doctor Profile Pages
  const doctorPages: MetadataRoute.Sitemap = [
    'DrTanvi',
    'DrUrvashi',
    'DrAnkit',
    'DrHarshada',
    'DrApurva',
    'DrTejas',
    'DrSwejal',
  ].map((doc) => ({
    url: `${baseUrl}/Doctors/${doc}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // 6. Policies & Legal Pages
  const policyPages: MetadataRoute.Sitemap = [
    '/cancellation-refund',
    '/privacy-policy',
    '/terms-conditions',
    '/shipping-policy',
    '/account-deletion',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.5,
  }));

  // 7. Herr Health by PhysioPhy Vertical Brand Pages
  const herrHealthPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/herr-health`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    ...getHerHealthSlugs().map((slug) => ({
      url: `${baseUrl}/herr-health/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ];

  // 8. AgeWell 50+ Vertical Brand Pages
  const ageWellPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/agewell-50`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    ...getAgeWellSlugs().map((slug) => ({
      url: `${baseUrl}/agewell-50/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ];

  return [
    ...corePages,
    ...landingPages,
    ...specialityPages,
    ...conditionPages,
    ...herrHealthPages,
    ...ageWellPages,
    ...doctorPages,
    ...policyPages,
  ];
}
