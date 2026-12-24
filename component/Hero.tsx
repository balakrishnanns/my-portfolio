import { Download } from "lucide-react";

export default function Hero() {
  const email = "balakrishnan.srinivasan94@gmail.com";
  const LinkedinRemixIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="21"
      viewBox="0 0 14 14"
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M2.183 0H2.16A1.826 1.826 0 0 0 .375 1.774a1.846 1.846 0 0 0 1.808 1.82a1.816 1.816 0 0 0 1.775-1.83v-.016A1.816 1.816 0 0 0 2.183 0m.407 5.44a6 6 0 0 0-.418-.01c-.174 0-.307.001-.42.01a1 1 0 0 0-.113.012v7.264q.043.008.115.013c.114.007.246.008.418.008s.303 0 .416-.008q.066-.005.107-.012V5.451a1 1 0 0 0-.105-.012m1.18-.688c.132.22.175.464.175.697v7.299c0 .233-.046.477-.186.694a1.1 1.1 0 0 1-.545.428c-.185.07-.377.094-.54.105c-.16.012-.333.012-.49.012H2.16c-.157 0-.33 0-.492-.012a2 2 0 0 1-.542-.104a1.1 1.1 0 0 1-.547-.425a1.25 1.25 0 0 1-.19-.698V5.449c0-.235.044-.481.18-.7c.14-.229.342-.366.543-.445c.189-.074.385-.1.55-.112c.163-.011.338-.011.498-.011h.024c.16 0 .334 0 .496.011c.164.012.36.039.549.113c.2.08.4.219.54.447M8.257 6.04c.361-.484.92-.738 1.717-.738c1.375 0 2.522 1.09 2.522 2.473v4.913q-.04.006-.103.01c-.113.009-.246.009-.42.009s-.307 0-.42-.008l-.103-.01V8.883c0-1.174-.88-2.229-2.14-2.17c-1.248-.017-2.08 1.013-2.08 2.2v3.803a1 1 0 0 1-.11.012a7 7 0 0 1-.423.008a7 7 0 0 1-.42-.008l-.103-.01V5.421l.073-.002a10 10 0 0 1 .373.002c.103.002.217.006.327.01l.168.004a1 1 0 0 1 .016.214a.625.625 0 0 0 1.126.39m1.717-1.988c-.7 0-1.356.151-1.91.495a.88.88 0 0 0-.714-.356c-.078 0-.19-.004-.327-.008q-.168-.006-.375-.01a11 11 0 0 0-.425-.003a2.4 2.4 0 0 0-.39.033a1.07 1.07 0 0 0-.683.426c-.176.247-.226.541-.226.82v7.299c0 .23.044.474.183.69c.143.225.345.357.542.431c.186.07.379.095.542.106c.16.012.335.012.494.012h.024c.16 0 .334 0 .496-.012a1.9 1.9 0 0 0 .542-.105c.197-.073.4-.203.546-.427a1.26 1.26 0 0 0 .187-.695V8.914c0-.625.39-.96.825-.95h.052c.434-.026.843.328.843.92v3.834c0 .23.044.474.183.691c.143.225.345.356.542.43c.186.07.379.096.542.107c.16.01.335.01.494.01h.024c.16 0 .333 0 .494-.01c.163-.011.356-.036.541-.106c.198-.075.4-.206.543-.43c.139-.218.183-.461.183-.692V7.775c0-2.11-1.745-3.723-3.772-3.723"
        clipRule="evenodd"
      />
    </svg>
  );
  const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      {...props}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <rect width="20" height="16" x="2" y="4" rx="2" />
      </g>
    </svg>
  );
  return (
    <section
      id="home"
      className="flex min-h-screen items-center pb-16 pt-24 md:pb-0 md:pt-20"
    >
      <div className="container-custom grid items-center gap-12 md:grid-cols-2">
        <div>
          {/* <p className="mb-5 font-medium text-indigo-400">
            HELLO, WELCOME TO MY PORTFOLIO
          </p> */}

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="gradient-text">Balakrishnan</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-300">
            Senior Software Engineer
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            I have 7 years of experience in frontend development, specializing
            in React.js, JavaScript, TypeScript and building scalable,
            responsive web applications.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-indigo-600 px-6 py-3 font-medium transition hover:bg-indigo-500"
            >
              View Projects
            </a>

            <a
              href="/Balakrishnan_Senior_Software_Engineer.pdf"
              download="Balakrishnan_Senior_Software_Engineer.pdf"
              className="flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 transition hover:border-indigo-400"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex items-start gap-6">
            <a
              href="https://www.linkedin.com/in/balakrishnan-srinivasan-163159213/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinRemixIcon
                className="text-gray-400 hover:text-white"
                // fontSize={25}
              />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(
                "React.js Developer Opportunity",
              )}&body=${encodeURIComponent(
                "Hi Balakrishnan,\n\nI would like to connect with you.",
              )}`}
              target="_blank"
              aria-label="Email"
            >
              <MailIcon className="text-gray-400 hover:text-white" />
            </a>
          </div>
        </div>

        <div className="flex justify-center pb-6 md:pb-0">
          <div className="relative">
            <div className="flex h-72 w-72 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/10 shadow-2xl shadow-indigo-500/10 sm:h-96 sm:w-96">
              <div className="text-center">
                <p className="text-7xl font-bold gradient-text">7+</p>
                <p className="mt-3 text-lg text-gray-300">
                  Years of Experience
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  Frontend Development
                </p>
              </div>
            </div>

            {/* Available for hire badge */}
            <div className="absolute -bottom-4 right-0 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1020] px-5 py-3 shadow-xl shadow-black/40 sm:-right-4">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
              </span>
              <span className="text-sm font-medium text-gray-200">
                Actively Seeking
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
