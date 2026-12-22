import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts", "public/monographs/kit/vendor/**"]
  },
  ...nextVitals,
  {
    rules: {
      "react-hooks/set-state-in-effect": "off"
    }
  },
  {
    files: ["components/editorial/**/*.tsx", "components/trails/TrailPhoto.tsx", "components/ui/Lightbox.tsx", "app/design/**/*.tsx"],
    rules: {
      "@next/next/no-img-element": "off"
    }
  },
  {
    files: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}"],
    ignores: ["components/ui/SiteLink.tsx"],
    rules: {
      "no-restricted-imports": ["error", { paths: [{ name: "next/link", message: "Link through SiteLink (components/ui/SiteLink.tsx), which opens a craft's built page as a document (decision 0270)." }] }]
    }
  }
];

export default config;
