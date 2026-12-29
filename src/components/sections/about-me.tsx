import Image from 'next/image';
import AshfaqueFullPose from '/public/images/ashfaque-full-pose.jpg';
import Tag from '@/components/data-display/tag';
import Container from '@/components/layout/container';
import Typography from '@/components/general/typography';

const AboutMeSection = () => {
  return (
    <Container className="bg-gray-50" id="about">
      <div className="self-center">
        <Tag label="About me" />
      </div>

      <div className="flex w-full flex-col justify-between gap-12 md:flex-row">
        {/* Image */}
        <div className="flex justify-center md:order-first md:justify-end">
          <div className="relative h-[380px] w-[320px] md:h-[460px] md:w-[380px] lg:h-[520px] lg:w-[440px]">
            <Image
              src={AshfaqueFullPose}
              alt="Fullpose of Ashfaque"
              className="absolute z-10 h-[360px] w-[280px] border-8 border-gray-50 max-md:left-5 md:right-0 md:top-0 md:h-[420px] md:w-[340px] lg:h-[480px] lg:w-[400px]"
              style={{ objectFit: 'cover' }}
            ></Image>
            <div className="absolute h-[360px] w-[320px] border-8 border-transparent bg-gray-200 max-md:top-5 md:bottom-0 md:left-0 md:h-[420px] md:w-[340px] lg:h-[480px] lg:w-[400px]"></div>
          </div>
        </div>

        {/* Content */}

        <div className="flex max-w-xl flex-col gap-6">
          <Typography variant="h3">A little more about me</Typography>

          <Typography>
            I&apos;m a frontend developer who enjoys turning ideas and
            requirements into functional, intuitive digital experiences. Over
            the years, I&apos;ve worked on a variety of web applications, from
            e-commerce platforms and booking systems to business management
            tools.
          </Typography>

          <Typography>
            My primary focus is frontend development with React.js and Next.js,
            along with JavaScript and TypeScript. I&apos;ve also gained hands-on
            experience with Shopify Hydrogen and headless commerce, working on
            storefront features, custom checkout extensions and integrations. I
            enjoy understanding how things work beyond the UI, which has also
            given me experience with Node.js, Express.js and API integrations.
          </Typography>

          <Typography>
            I value clean code, reusable components and thoughtful architecture.
            I enjoy taking ownership of features, collaborating with teams and
            working through challenging problems to deliver reliable solutions.
          </Typography>

          <Typography>
            Outside of development, I enjoy travelling, exploring new places and
            spending time on YouTube. I also enjoy sharing what I learn and
            keeping up with the ever-evolving world of web development.
          </Typography>

          <Typography>Some quick things about me:</Typography>

          <div className="flex flex-col gap-2 md:flex-row md:gap-6">
            <ul className="flex list-inside list-disc flex-col gap-2">
              <Typography component="li">
                Mechanical Engineering background
              </Typography>
              <Typography component="li">Avid learner</Typography>
            </ul>
            <ul className="flex list-inside list-disc flex-col gap-2">
              <Typography component="li">
                Interested in new technologies
              </Typography>
              <Typography component="li">Enjoy travelling</Typography>
            </ul>
          </div>

          <Typography>
            I&apos;m always open to connecting with fellow developers,
            discussing interesting ideas and exploring new full-time frontend
            development opportunities. Feel free to reach out!
          </Typography>
        </div>
      </div>
    </Container>
  );
};

export default AboutMeSection;
