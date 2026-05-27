interface SectionVisibility {
  id: string;
  name: string;
  title: string;
  visible: boolean;
  page: string;
}

interface ContentSection {
  id: string;
  title: string;
  content: string;
  description?: string;
  imageUrl?: string;
  page: string;
  position: number;
  visible: boolean;
}

const sectionVisibility: SectionVisibility[] = [
  { id: '1', name: 'hero', title: 'Hero Section', visible: true, page: 'home' },
  { id: '2', name: 'about', title: 'About Us', visible: true, page: 'home' },
  { id: '3', name: 'features', title: 'Why Choose Us', visible: true, page: 'home' },
  { id: '4', name: 'courses', title: 'Courses and Programs', visible: true, page: 'home' },
  { id: '5', name: 'stats', title: 'Statistics', visible: true, page: 'home' },
  { id: '6', name: 'testimonials', title: 'Testimonials', visible: true, page: 'home' },
  { id: '7', name: 'faq', title: 'FAQ', visible: true, page: 'home' },
  { id: '8', name: 'cta', title: 'Call to Action', visible: true, page: 'home' },
  { id: '9', name: 'story', title: 'Our Story', visible: true, page: 'about' },
  { id: '10', name: 'mission', title: 'Our Mission', visible: true, page: 'about' },
  { id: '11', name: 'vision', title: 'Our Vision', visible: true, page: 'about' },
  { id: '12', name: 'milestones', title: 'Our Journey', visible: true, page: 'about' },
  { id: '13', name: 'achievements', title: 'Our Achievements', visible: true, page: 'about' },
  { id: '14', name: 'about-cta', title: 'Call to Action', visible: true, page: 'about' },
  { id: '15', name: 'contact-info', title: 'Contact Information', visible: true, page: 'contact' },
  { id: '16', name: 'contact-form', title: 'Contact Form', visible: true, page: 'contact' },
  { id: '17', name: 'map', title: 'Office Location', visible: true, page: 'contact' },
  { id: '18', name: 'contact-features', title: 'Support Features', visible: true, page: 'contact' },
  { id: '19', name: 'contact-cta', title: 'Call to Action', visible: true, page: 'contact' }
];

const contentSections: ContentSection[] = [];

export const mockApi = {
  getSectionVisibility: (page?: string) => {
    if (page) {
      return Promise.resolve(sectionVisibility.filter(s => s.page === page));
    }
    return Promise.resolve(sectionVisibility);
  },

  getContentSections: (page: string) => {
    return Promise.resolve({
      data: contentSections.filter(s => s.page === page)
    });
  },
};

export type { ContentSection };
