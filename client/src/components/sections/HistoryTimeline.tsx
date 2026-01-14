interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: string;
}

interface HistoryTimelineProps {
  className?: string;
}

export const HistoryTimeline = ({ className = '' }: HistoryTimelineProps) => {
  const timelineEvents: TimelineEvent[] = [
    {
      year: '2021',
      title: 'Foundation & Vision',
      description:
        'SKSVS was established in the aftermath of independence, bringing together Kathiyawadi families to preserve cultural identity and support community welfare.',
      icon: 'SparklesIcon',
    },
    {
      year: '2022',
      title: 'Educational & Health Initiatives',
      description:
        'Launched scholarship programs and educational support systems for higher education and professional growth.',
      icon: 'AcademicCapIcon',
    },
    {
      year: '2023',
      title: 'Pan-Kathiyawad Expansion',
      description:
        'Established regional chapters across multiple states, strengthening community bonds nationwide.',
      icon: 'GlobeAltIcon',
    },
    {
      year: '2024',
      title: 'Cultural Renaissance',
      description:
        'Initiated cultural festivals and heritage preservation programs for future generations.',
      icon: 'MusicalNoteIcon',
    },
    {
      year: '2025',
      title: 'Professional Network Launch',
      description:
        'Launched the Expert Directory to support professional collaboration and growth.',
      icon: 'BriefcaseIcon',
    },
    {
      year: '2026',
      title: 'Digital Transformation',
      description:
        'Introduced digital directories, communication platforms, and online community engagement.',
      icon: 'ComputerDesktopIcon',
    },
  ];

  return (
    <section
      className={`bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/20 rounded-full mb-4 border border-accent/30">
            <p className="text-sm font-semibold text-accent">Our Journey</p>
          </div>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-4">
            5+ Years of Community Excellence
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            A timeline of resilience, unity, and service to the Kathiyawad Sunni
            Vora community.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-accent/30 lg:-ml-px" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={event.year}
                className={`relative flex flex-col lg:flex-row gap-8 ${
                  index % 2 === 0
                    ? 'lg:flex-row'
                    : 'lg:flex-row-reverse'
                }`}
              >
                <div className="lg:w-1/2">
                  <div className="bg-background rounded-xl p-6 shadow-md border border-accent/20">
                    <p className="text-2xl font-serif font-bold text-accent mb-2">
                      {event.year}
                    </p>
                    <h3 className="text-xl font-serif font-semibold mb-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {event.description}
                    </p>
                  </div>
                </div>

                <div className="absolute left-6 lg:left-1/2 top-6 w-4 h-4 bg-accent rounded-full border-4 border-background lg:-ml-2" />
                <div className="lg:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
