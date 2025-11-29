import React, { useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Container,
  Grid,
  Paper,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Icon } from "@iconify/react";

/* -------------------------------------------------------------
   ANIMATIONS (lightweight, GPU-friendly)
------------------------------------------------------------- */

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const floatSoft = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const slideInUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

/* -------------------------------------------------------------
   WRAPPER – matches Pricing theme (dark, premium)
------------------------------------------------------------- */

const FAQWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  background:
    "radial-gradient(circle at 0% 0%, #1d283a 0%, transparent 50%)," +
    "radial-gradient(circle at 100% 0%, #020617 0%, transparent 55%)," +
    "linear-gradient(135deg, #020617 0%, #020617 40%, #020617 100%)",
  paddingTop: theme.spacing(14),
  paddingBottom: theme.spacing(16),
  [theme.breakpoints.down("md")]: {
    paddingTop: theme.spacing(10),
    paddingBottom: theme.spacing(10),
  },
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "url('/textures/grain.png'), radial-gradient(circle at 50% 0%, rgba(148,163,184,0.12), transparent 60%)",
    opacity: 0.25,
    mixBlendMode: "overlay",
    pointerEvents: "none",
    zIndex: 1,
  },
}));

const FloatingShape = styled(Box)(
  ({ size = 120, top, left, right, bottom }) => ({
    position: "absolute",
    width: size,
    height: size,
    borderRadius: "999px",
    background:
      "radial-gradient(circle at 30% 20%, rgba(248, 113, 22, 0.22), transparent 65%)",
    filter: "blur(4px)",
    opacity: 0.75,
    animation: `${floatSoft} 10s ease-in-out infinite`,
    top,
    left,
    right,
    bottom,
    zIndex: 0,
  })
);

/* -------------------------------------------------------------
   TYPOGRAPHY
------------------------------------------------------------- */

const PageHeading = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 800,
  fontSize: "clamp(2.2rem, 3vw, 2.6rem)",
  lineHeight: 1.1,
  color: "#e5e7eb",
  letterSpacing: "-0.03em",
  marginBottom: theme.spacing(2),
}));

const HighlightPill = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "6px 14px",
  borderRadius: 999,
  background: "linear-gradient(90deg, #f97316, #facc15)",
  color: "#0f172a",
  fontWeight: 700,
  fontSize: "0.9rem",
  boxShadow: "0 10px 30px rgba(248, 113, 22, 0.45)",
}));

const PageSubheading = styled(Typography)(({ theme }) => ({
  color: "rgba(226,232,240,0.82)",
  fontSize: "1rem",
  lineHeight: 1.7,
  maxWidth: 420,
}));

/* -------------------------------------------------------------
   CARDS + ACCORDIONS
------------------------------------------------------------- */

const FAQCard = styled(Paper)(({ theme }) => ({
  background: "rgba(15,23,42,0.96)",
  borderRadius: 24,
  border: "1px solid rgba(148,163,184,0.25)",
  boxShadow: "0 26px 70px rgba(15,23,42,0.7)",
  backdropFilter: "blur(18px)",
  position: "relative",
  overflow: "hidden",
  padding: theme.spacing(4.5),
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(3),
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    background: "linear-gradient(90deg, #f97316, #facc15, #f97316)",
    backgroundSize: "200% 100%",
    animation: `${gradientShift} 12s linear infinite`,
    opacity: 0.9,
  },
}));

const SectionHeader = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  display: "flex",
  alignItems: "center",
  gap: 10,
  fontSize: "1.1rem",
  fontWeight: 700,
  color: "#e5e7eb",
  marginBottom: theme.spacing(3),
}));

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  background: "transparent",
  borderRadius: "0 !important",
  boxShadow: "none",
  borderBottom: "1px solid rgba(51,65,85,0.7)",
  "&:last-of-type": {
    borderBottom: "none",
  },
  "&::before": {
    display: "none",
  },
}));

const AccordionTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontSize: "1.03rem",
  fontWeight: 600,
  color: "#f9fafb",
  letterSpacing: "-0.01em",
}));

const ExpandIcon = styled(ExpandMoreIcon)(({ theme }) => ({
  color: "#9ca3af",
  transition: "transform 0.2s ease, color 0.2s ease",
}));

const HighlightedText = styled("strong")(() => ({
  display: "inline-block",
  background: "linear-gradient(45deg, #f97316, #facc15)",
  color: "#0f172a",
  padding: "3px 10px",
  borderRadius: 999,
  fontWeight: 700,
  fontSize: "0.9em",
  lineHeight: 1.2,
  boxShadow: "0 2px 10px rgba(248,113,22,0.4)",
}));

/* -------------------------------------------------------------
   DATA (your content – unchanged)
------------------------------------------------------------- */

const linkBuildingFAQs = [
  {
    id: "panel1",
    question: "What are link building services?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          <HighlightedText>Link building services</HighlightedText> involve
          acquiring high-quality backlinks from relevant and authoritative
          websites to improve your site’s visibility, authority, and search
          engine rankings.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          <HighlightedText>At EthicalBacklinks.com</HighlightedText>, we
          specialize in building powerful, white-hat backlinks that help search
          engines trust your website. Our most popular offering is our fully
          managed monthly link building package — we analyze competitors,
          identify high-impact pages, and create customized backlink strategies
          to accelerate your rankings naturally.
        </Typography>
      </>
    ),
  },
  {
    id: "panel2",
    question: "What link building strategies do you use?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          We utilize a diverse set of 20+ proven link building strategies,
          carefully tailored to each client’s industry and goals. These include:
        </Typography>

        <Box
          component="ol"
          sx={{
            mb: 4,
            pl: 3,
            "& li": {
              mb: 1.5,
              fontSize: "0.98rem",
              color: "#e2e8f0",
              lineHeight: 1.6,
              "&::marker": {
                color: "#fb923c",
                fontWeight: "bold",
              },
            },
          }}
        >
          <li>Editorial Outreach</li>
          <li>HARO & Journalist Outreach</li>
          <li>Content Creation</li>
          <li>Guest Posting</li>
          <li>Skyscraper Technique</li>
          <li>Content Marketing</li>
          <li>Competitor Backlink Analysis</li>
          <li>Unlinked Brand Mentions</li>
          <li>Broken Link Building</li>
          <li>Resource Page Outreach</li>
          <li>Link Insertions (Niche Edits)</li>
          <li>PR Link Building</li>
          <li>Directory Submissions</li>
        </Box>

        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          Our approach is always customized, no one-size-fits-all. We focus on
          building high-quality, white-hat links that actually move the needle
          and drive long-term SEO results.
        </Typography>
      </>
    ),
  },
  {
    id: "panel3",
    question: "What are white-hat links?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          White hat link building refers to creating links in an organic,
          natural way. We build all of our links by launching outreach campaigns
          and developing a real rapport and relationship with other bloggers,
          journalists, and webmasters which leads to them linking back to your
          website. This allows us to earn backlinks on authoritative websites
          that we wouldn&apos;t otherwise be able to land.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          This white-hat methodology is in stark contrast to black hat link
          building, which involves the active creation of links in a clear
          attempt to manipulate search engines, for example with social
          bookmarking, comment spam, forum spam, web 2.0s etc.
        </Typography>
      </>
    ),
  },
  {
    id: "panel4",
    question: "Why do I need a link building agency?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          White-hat link building involves earning backlinks naturally through
          ethical methods like personalized outreach, content-driven
          relationships, and genuine collaboration with bloggers, journalists,
          and webmasters. These links come from relevant, authoritative sources
          and align with Google’s guidelines.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          This approach is the opposite of black-hat tactics, which rely on
          manipulative practices like spammy comments, link farms, or automated
          link schemes — all of which can harm your website’s reputation and
          rankings.
        </Typography>
      </>
    ),
  },
  {
    id: "panel5",
    question: "What separates you from competitors?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          Unlike typical link building services, we take a fully personalized
          and organic approach to every project. We don’t rely on outdated link
          catalogs or bulk databases — instead, we craft custom outreach
          campaigns that reflect your brand’s voice and values.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          What truly sets us apart is our focus. We’re not a general SEO agency
          — we’re 100% specialized in link building. Our team consists of
          experienced, proven link builders who understand what it takes to
          develop a powerful, natural backlink profile that gives you a real
          edge over the competition.
        </Typography>
      </>
    ),
  },
  {
    id: "panel6",
    question: "How many links do you build per month?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          The number of links we build per month depends on your chosen package
          and project scope. On average, we build between{" "}
          <HighlightedText>
            15 to 30 high-quality backlinks monthly.
          </HighlightedText>
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          We also assess your niche, competition, and current SEO stage to
          recommend a safe and effective link volume. For example, a local
          service site might need far fewer links than a global SaaS brand.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          Each plan includes a{" "}
          <HighlightedText>guaranteed minimum number of links,</HighlightedText>{" "}
          and we often exceed that target based on the quality of content
          available for outreach.
        </Typography>
      </>
    ),
  },
];

const reportingFAQs = [
  {
    id: "reporting1",
    question: "How long does it take to see results?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          The timeline for seeing SEO results from link building varies based on
          your industry, competition level, and website health. In{" "}
          <HighlightedText>low-competition niches,</HighlightedText> you might
          start noticing improvements within{" "}
          <HighlightedText>2–3 months.</HighlightedText> However, for{" "}
          <HighlightedText>more competitive industries,</HighlightedText> it can
          take <HighlightedText>6+ months</HighlightedText> to see significant
          gains.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          Link building is a long-term investment — not an overnight fix. Our
          focus is on building high-quality, white-hat backlinks that provide
          lasting value and align with Google’s guidelines. We always set clear
          expectations up front and continuously monitor performance to ensure
          your campaign is moving in the right direction.
        </Typography>
      </>
    ),
  },
  {
    id: "reporting2",
    question: "What makes a good backlink?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          A good backlink comes from a{" "}
          <HighlightedText>relevant, high-authority website</HighlightedText>{" "}
          with real organic traffic. These links act as trust signals to Google,
          showing that credible sources are referencing your content — much like
          receiving genuine, positive reviews.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          Not all backlinks are created equal. Low-quality links from spammy or
          traffic-less sites offer little to no value and can even harm your
          SEO. Unfortunately, many providers rely on such tactics.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          We focus on earning{" "}
          <HighlightedText>contextual, high-quality backlinks</HighlightedText>{" "}
          that actually move the needle — the kind trusted by SEO managers at
          top-performing online businesses.
        </Typography>
      </>
    ),
  },
  {
    id: "reporting3",
    question: "How do you report on links?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          We keep reporting clean, transparent, and real-time — no fluff.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          You’ll get access to a live tracking sheet that updates throughout the
          month with every new link we build. It includes all key details like:
        </Typography>
        <Box
          component="ul"
          sx={{
            mb: 4,
            pl: 3,
            "& li": {
              mb: 1.5,
              fontSize: "0.98rem",
              color: "#e2e8f0",
              lineHeight: 1.6,
              "&::marker": {
                color: "#fb923c",
                fontWeight: "bold",
              },
            },
          }}
        >
          <li>
            The website and the exact blog/article where your link is placed
          </li>
          <li>The anchor text used in the content</li>
          <li>The specific page on your website being linked to</li>
          <li>Traffic metrics</li>
          <li>Domain authority and other relevant SEO metrics</li>
          <li>Estimated organic traffic of the referring site</li>
        </Box>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          At the end of each month, we’ll also send you a concise monthly report
          summarizing what’s been done and what’s next.
        </Typography>
      </>
    ),
  },
  {
    id: "reporting4",
    question: "How do you monitor results?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          We don’t just build backlinks and leave the rest to chance. We closely
          track performance to make sure our efforts lead to real SEO
          improvements.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          Using tools like Ahrefs, we actively monitor keyword rankings, traffic
          movement, and how each backlink impacts your site. At the beginning of
          every campaign, we create a clear list of target pages that have the
          most potential to benefit from link building.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          As the campaign progresses, we keep an eye on how those pages are
          performing. This helps us stay focused on what really matters — higher
          rankings, more traffic, and long-term results that actually move the
          needle.
        </Typography>
      </>
    ),
  },
  {
    id: "reporting5",
    question: "How do we communicate?",
    answer: (
      <>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          You can reach out to our team anytime. We are available 24/7 and
          usually respond the same day, except during major holidays like Eid ul
          Fitr, Eid ul Adha, and Christmas.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          You also have the flexibility to book a call whenever it suits you.
          We’re happy to set up regular strategy calls to discuss progress,
          planning, and upcoming goals.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: "1.02rem",
            lineHeight: 1.7,
            color: "#cbd5f5",
          }}
        >
          Each month, you’ll receive a detailed link building report sent
          directly to your registered email, including all completed backlinks
          and key SEO insights to keep you fully informed.
        </Typography>
      </>
    ),
  },
];

/* -------------------------------------------------------------
   COMPONENT
------------------------------------------------------------- */

const StunningFAQSection = () => {
  const theme = useTheme();
  const isLgDown = useMediaQuery(theme.breakpoints.down("lg"));
  const [expanded, setExpanded] = useState(null);
  const [reportingExpanded, setReportingExpanded] = useState(null);

  const handleChange = (panel) => (_, isExpanded) => {
    setExpanded(isExpanded ? panel : null);
  };

  const handleReportingChange = (panel) => (_, isExpanded) => {
    setReportingExpanded(isExpanded ? panel : null);
  };

  return (
    <FAQWrapper>
      {/* Floating glows */}
      {/* <FloatingShape top="8%" left="4%" size={180} />
      <FloatingShape bottom="6%" right="5%" size={220} /> */}

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          animation: `${slideInUp} 0.7s ease-out`,
        }}
      >
        <Grid container spacing={{ xs: 6, md: 8 }}>
          {/* LEFT: Heading + Link Building FAQs (scrollable on desktop) */}
          <Grid item xs={12} lg={7}>
            {/* Heading */}
            <Box sx={{ mb: 4 }}>
              <PageHeading>
                Frequently Asked <br />
                <HighlightPill>
                  <Icon icon="mdi:help-circle-outline" width={18} height={18} />
                  Questions
                </HighlightPill>
              </PageHeading>
              <PageSubheading>
                Find answers to the most common questions about our link
                building services, reporting, and how we work with growth teams.
              </PageSubheading>
            </Box>

            {/* Scrollable area only on large screens */}
            <Box
              sx={{
                maxHeight: { lg: "620px" },
                overflowY: { lg: "auto", xs: "visible" },
                pr: { lg: 1.5, xs: 0 },
                "&::-webkit-scrollbar": {
                  width: 6,
                },
                "&::-webkit-scrollbar-track": {
                  background: "transparent",
                },
                "&::-webkit-scrollbar-thumb": {
                  background: "rgba(148,163,184,0.7)",
                  borderRadius: 999,
                },
              }}
            >
              <FAQCard>
                <SectionHeader>
                  <Icon
                    icon="mdi:link-variant"
                    width={24}
                    height={24}
                    color="#f97316"
                  />
                  Link Building FAQs
                </SectionHeader>

                {linkBuildingFAQs.map((faq) => {
                  const isOpen = expanded === faq.id;
                  return (
                    <StyledAccordion
                      key={faq.id}
                      expanded={isOpen}
                      onChange={handleChange(faq.id)}
                    >
                      <AccordionSummary
                        expandIcon={
                          <ExpandIcon
                            sx={{
                              transform: isOpen
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                              color: isOpen ? "#f97316" : "#9ca3af",
                            }}
                          />
                        }
                        sx={{
                          px: 0,
                          py: 1.5,
                          "& .MuiAccordionSummary-content": {
                            margin: 0,
                          },
                        }}
                      >
                        <AccordionTitle>{faq.question}</AccordionTitle>
                      </AccordionSummary>
                      <AccordionDetails
                        sx={{
                          px: 0,
                          pt: 1,
                          pb: 2.5,
                        }}
                      >
                        {faq.answer}
                      </AccordionDetails>
                    </StyledAccordion>
                  );
                })}
              </FAQCard>
            </Box>
          </Grid>

          {/* RIGHT: Backlink Reporting – sticky on desktop */}
          <Grid item xs={12} lg={5}>
            <Box
              sx={{
                position: { lg: "sticky", xs: "static" },
                top: { lg: 110, xs: "auto" },
              }}
            >
              <FAQCard
                sx={{
                  background:
                    "radial-gradient(circle at 0% 0%, rgba(248,113,22,0.12), transparent 55%), rgba(15,23,42,0.96)",
                }}
              >
                <SectionHeader>
                  <Icon
                    icon="mdi:chart-line"
                    width={24}
                    height={24}
                    color="#38bdf8"
                  />
                  Backlink Reporting
                </SectionHeader>

                {reportingFAQs.map((faq) => {
                  const isOpen = reportingExpanded === faq.id;
                  return (
                    <StyledAccordion
                      key={faq.id}
                      expanded={isOpen}
                      onChange={handleReportingChange(faq.id)}
                    >
                      <AccordionSummary
                        expandIcon={
                          <ExpandIcon
                            sx={{
                              transform: isOpen
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                              color: isOpen ? "#38bdf8" : "#9ca3af",
                            }}
                          />
                        }
                        sx={{
                          px: 0,
                          py: 1.5,
                          "& .MuiAccordionSummary-content": {
                            margin: 0,
                          },
                        }}
                      >
                        <AccordionTitle>{faq.question}</AccordionTitle>
                      </AccordionSummary>
                      <AccordionDetails
                        sx={{
                          px: 0,
                          pt: 1,
                          pb: 2.5,
                        }}
                      >
                        {faq.answer}
                      </AccordionDetails>
                    </StyledAccordion>
                  );
                })}
              </FAQCard>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </FAQWrapper>
  );
};

export default StunningFAQSection;
