import PropTypes from "prop-types"
import { Head } from 'vite-react-ssg';

const DOMAIN = 'https://patyodklima.hu';
const DEFAULT_OG_IMAGE = `${DOMAIN}/images/og-image.jpg`;
const SITE_NAME = 'Pátyod Klíma';

/**
 * Sets the page title, description, canonical URL and the social media tags.
 * When no image is given, the default 1200x630 share image is used.
 *
 * @param {object} props - Component props.
 * @param {string} props.title - Page title.
 * @param {string} props.description - Page description.
 * @param {string} [props.url=''] - Page path, for example "/privacypolicy".
 * @param {string} [props.image=''] - Absolute URL of a custom share image.
 * @param {boolean} [props.noindex=false] - Ask search engines not to index the page.
 * @returns {JSX.Element} Head tags.
 */
export default function Seo({ title, description, url = '', image = '', noindex = false }) {
    const currentUrl = `${DOMAIN}${url}`;
    const ogImage = image || DEFAULT_OG_IMAGE;
    const hasDefaultImage = !image;

    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={description} />

            {noindex ? (
                <meta name="robots" content="noindex, nofollow" />
            ) : (
                <meta name="robots" content="index, follow" />
            )}

            <link rel="canonical" href={currentUrl} />

            <meta property="og:type" content="website" />
            <meta property="og:locale" content="hu_HU" />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:url" content={currentUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={ogImage} />
            {hasDefaultImage && <meta property="og:image:width" content="1200" />}
            {hasDefaultImage && <meta property="og:image:height" content="630" />}

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
        </Head>
    );
}

Seo.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    url: PropTypes.string,
    image: PropTypes.string,
    noindex: PropTypes.bool
};