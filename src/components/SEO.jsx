import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, url = 'https://lavieillepie.fr' }) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="French" />
      <meta name="author" content="La Vieille Pie" />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="restaurant" />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="fr_FR" />
      <meta
        property="og:image"
        content="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85"
      />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Restaurant',
          name: 'La Vieille Pie',
          description:
            "Bistrot de quartier, coffee shop et bar parisien authentique au cœur du 18ème arrondissement de Paris. Burgers, bagels, bière maison, cocktails et brunch dominical.",
          url: 'https://lavieillepie.fr',
          telephone: '+33XXXXXXXXX',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '24 rue Pajol',
            addressLocality: 'Paris',
            postalCode: '75018',
            addressCountry: 'FR',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: '48.8899898',
            longitude: '2.3632062',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '08:00',
              closes: '00:00',
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Saturday', 'Sunday'],
              opens: '09:00',
              closes: '00:00',
            },
          ],
          servesCuisine: ['French', 'Burgers', 'Coffee', 'Cocktails'],
          priceRange: '€',
          hasMap: 'https://maps.google.com/?q=24+rue+Pajol+75018+Paris',
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.2',
            reviewCount: '87',
          },
        })}
      </script>
    </Helmet>
  )
}
