import "./AboutPage.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-container">
          <p className="about-eyebrow">ABOUT DAWG</p>

          <h1>
            Traveling with pets
            <br />
            shouldn't be this complicated.
          </h1>

          <p className="about-hero-description">
            A community built around real experiences, shared knowledge, and
            making pet travel more accessible.
          </p>
        </div>
      </section>

      <section className="about-content">
        <div className="about-container">
          <div className="about-section">
            <p className="about-label">WHERE IT STARTED</p>

            <h2>Built from personal experience.</h2>

            <p>
              DAWG was born out of the personal experience of traveling
              internationally with a pet and discovering just how complicated
              the process can become.
            </p>

            <p>
              What initially seems like a straightforward trip can quickly turn
              into a maze of paperwork, health certificates, vaccinations,
              airline requirements, import regulations, transportation
              arrangements, and country-specific rules.
            </p>

            <p>
              Every destination can introduce a different set of requirements.
              Information can be difficult to locate, difficult to understand,
              and sometimes difficult to confirm.
            </p>

            <p>
              And when you're responsible for the safety and well-being of an
              animal, getting things wrong isn't a small inconvenience.
            </p>
          </div>

          <div className="about-section">
            <p className="about-label">THE PROBLEM</p>

            <h2>Getting help shouldn't cost a fortune.</h2>

            <p>
              There are companies and professional services that assist with
              international pet travel. Some offer document research, veterinary
              coordination, transportation arrangements, international pet
              shipping, and even private jet services.
            </p>

            <p>
              There are also providers that will organize the documentation
              process on behalf of pet owners, helping them navigate the
              requirements of different countries and airlines.
            </p>

            <p>
              These services can be valuable, particularly for complicated
              journeys. However, they can also be extremely expensive.
            </p>

            <p>
              Not every pet owner has the financial resources to hire a
              concierge service or pay thousands of dollars simply to navigate
              the information and paperwork involved in traveling with a pet.
            </p>

            <p>DAWG was created with a different approach in mind.</p>
          </div>

          <div className="about-highlight">
            <p className="about-highlight-label">OUR APPROACH</p>

            <h2>
              Shared knowledge is more powerful when everyone can participate.
            </h2>

            <p>
              Instead of building another expensive concierge service, we wanted
              to create a community where people could learn directly from one
              another.
            </p>
          </div>

          <div className="about-section">
            <p className="about-label">COMMUNITY FIRST</p>

            <h2>Real people. Real journeys. Firsthand experiences.</h2>

            <p>
              DAWG is designed as a community-led pet travel resource where
              people can share what they have learned through actual
              experiences.
            </p>

            <p>
              Whether someone has already completed an international move with
              their pet, is preparing for an upcoming trip, or is currently
              navigating the documentation process, their experience can help
              someone else.
            </p>

            <p>We want members to be able to:</p>

            <ul>
              <li>
                Share firsthand experiences traveling internationally with pets.
              </li>
              <li>
                Discuss country-specific requirements and airline policies.
              </li>
              <li>
                Share practical information about documentation and veterinary
                preparation.
              </li>
              <li>
                Ask questions and receive feedback from people who have
                encountered similar situations.
              </li>
              <li>
                Document their travel journeys and help others learn from the
                process.
              </li>
              <li>
                Share updates when requirements, procedures, or experiences
                change.
              </li>
            </ul>
          </div>

          <div className="about-section">
            <p className="about-label">ACCURACY AND ACCOUNTABILITY</p>

            <h2>Experience matters. Verification matters too.</h2>

            <p>
              Firsthand experience is incredibly useful, but we also recognize
              that one person's experience does not automatically establish a
              universal travel requirement.
            </p>

            <p>
              Regulations change. Airlines update their policies. Government
              agencies introduce new procedures. Requirements that applied to
              one traveler may not apply to another.
            </p>

            <p>
              That's why DAWG encourages members to question information, share
              sources, identify outdated details, and check important
              requirements against official information.
            </p>

            <p>
              We want a community where people help each other maintain useful,
              accurate, and current information rather than simply repeating
              something they heard somewhere else.
            </p>

            <p>
              Community contributions are not official government guidance, and
              DAWG cannot independently guarantee every submission. Verification
              remains an important part of responsible pet travel planning.
            </p>
          </div>

          <div className="about-section">
            <p className="about-label">MORE THAN A TRAVEL WEBSITE</p>

            <h2>A place to connect, plan, and learn.</h2>

            <p>
              DAWG brings together travel planning tools, community discussions,
              shared experiences, informational resources, and a place to
              organize the journey.
            </p>

            <p>
              The platform is intended to grow through participation. The more
              people contribute their experiences, ask thoughtful questions, and
              help keep information current, the more useful the community
              becomes.
            </p>

            <p>
              We believe that useful knowledge should not be limited to people
              who can afford expensive travel assistance.
            </p>
          </div>

          <div className="about-final">
            <p className="about-label">THE DAWG MISSION</p>

            <h2>Because they're not just pets. They're family.</h2>

            <p>
              Our goal is to make traveling with the animals we love a little
              less overwhelming by bringing people, experiences, and information
              together.
            </p>

            <p>
              Wherever you're going, wherever you're coming from, and wherever
              your journey takes you next, you don't have to figure everything
              out alone.
            </p>

            <p className="about-signoff">Welcome to DAWG.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
