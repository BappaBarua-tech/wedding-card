import { WEDDING_CONFIG, PersonProfile } from '../data/weddingConfig';
import { CornerFiligree, FloralDivider } from './FloralOrnaments';
import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

function ProfileCard({ profile }: { profile: PersonProfile }) {
  return (
    <article className="relative h-full bg-[#FFF9F0] border border-[#D6B879]/55 p-8 sm:p-11 lg:p-12 flex flex-col justify-between transition-all duration-300 hover:border-[#A6894B] hover:-translate-y-0.5">
      {/* Delicate inner hairline frame */}
      <div
        className="pointer-events-none absolute inset-3 border border-[#D6B879]/28"
        aria-hidden="true"
      />
      <CornerFiligree
        position="tl"
        className="absolute top-3 left-3 w-12 h-12 text-[#D6B879]/85"
      />
      <CornerFiligree
        position="tr"
        className="absolute top-3 right-3 w-12 h-12 text-[#D6B879]/85"
      />
      <CornerFiligree
        position="bl"
        className="absolute bottom-3 left-3 w-12 h-12 text-[#D6B879]/85"
      />
      <CornerFiligree
        position="br"
        className="absolute bottom-3 right-3 w-12 h-12 text-[#D6B879]/85"
      />

      <div className="relative z-10 text-center">
        <div className="w-16 h-16 mx-auto mb-5 rounded-full border border-[#D6B879]/65 bg-[#123C32] text-[#E5D1A3] flex items-center justify-center font-serif text-3xl font-light">
          {profile.initial}
        </div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#A6894B] mb-2">
          {profile.role}
        </p>
        <h3 className="font-serif font-light text-4xl sm:text-[42px] text-[#123C32] leading-tight">
          {profile.fullName}
        </h3>
        <div className="h-px w-16 mx-auto bg-[#D6B879]/60 my-7" aria-hidden="true" />
      </div>

      <dl className="relative z-10 space-y-5 text-sm text-[#24211E]/85">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-4 border-b border-[#D6B879]/25">
          <dt className="text-[11px] uppercase tracking-[0.22em] text-[#A6894B] shrink-0">
            Father&apos;s Name
          </dt>
          <dd className="font-serif text-xl text-[#123C32] sm:text-right">
            {profile.fatherName}
          </dd>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-4 border-b border-[#D6B879]/25">
          <dt className="text-[11px] uppercase tracking-[0.22em] text-[#A6894B] shrink-0">
            Mother&apos;s Name
          </dt>
          <dd className="font-serif text-xl text-[#123C32] sm:text-right">
            {profile.motherName}
          </dd>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-4 border-b border-[#D6B879]/25">
          <dt className="text-[11px] uppercase tracking-[0.22em] text-[#A6894B] shrink-0">
            Siblings
          </dt>
          <dd className="font-serif text-xl text-[#123C32] sm:text-right">
            {profile.sibling}
          </dd>
        </div>

        <div className="pt-1">
          <dt className="text-[11px] uppercase tracking-[0.22em] text-[#A6894B] mb-2.5">
            Permanent Address
          </dt>
          <dd className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#24211E]/85">
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#24211E]/55 block">
                Village
              </span>
              <span className="font-medium text-[#123C32]">{profile.address.village}</span>
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#24211E]/55 block">
                Post Office
              </span>
              <span className="font-medium text-[#123C32]">{profile.address.postOffice}</span>
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#24211E]/55 block">
                Upazila
              </span>
              <span className="font-medium text-[#123C32]">{profile.address.upazila}</span>
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#24211E]/55 block">
                District
              </span>
              <span className="font-medium text-[#123C32]">{profile.address.district}</span>
            </div>
          </dd>
        </div>
      </dl>
    </article>
  );
}

export function BrideGroomSection() {
  return (
    <section
      id="couple"
      aria-labelledby="couple-heading"
      className="bg-[#E9DDCA]/35 text-[#24211E] py-24 lg:py-32 border-b border-[#D6B879]/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.28em] text-[#A6894B] mb-4">
            Introducing the Couple
          </p>
          <h2
            id="couple-heading"
            className="font-serif font-light text-4xl sm:text-5xl text-[#123C32] leading-tight"
          >
            Bride &amp; Groom
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#24211E]/75 leading-relaxed">
            With gratitude to both families who lovingly brought us together.
          </p>
          <FloralDivider tone="gold" className="mt-8" />
        </Reveal>

        <StaggerContainer
          stagger={0.16}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch"
        >
          <StaggerItem className="h-full">
            <ProfileCard profile={WEDDING_CONFIG.profiles.bride} />
          </StaggerItem>
          <StaggerItem className="h-full">
            <ProfileCard profile={WEDDING_CONFIG.profiles.groom} />
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
