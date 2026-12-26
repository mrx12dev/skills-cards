const PORTFOLIO_URL = 'https://github.com/mrx12dev';

const slideData = [
  {
    index: 0,
    headline: 'Frontend Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap', 'jQuery'],
    button: 'View Portfolio',
    href: PORTFOLIO_URL,
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    index: 1,
    headline: 'Backend & Databases',
    skills: ['PHP', 'Laravel', 'SQL / MySQL', 'MongoDB / NoSQL'],
    button: 'View Portfolio',
    href: PORTFOLIO_URL,
    src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80'
  },
  {
    index: 2,
    headline: 'Programming Languages',
    skills: ['Python', 'Java', 'C Language'],
    button: 'View Portfolio',
    href: PORTFOLIO_URL,
    src: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80'
  },
  {
    index: 3,
    headline: 'Design & Tools',
    skills: ['Figma', 'Git / GitHub', 'VS Code'],
    button: 'View Portfolio',
    href: PORTFOLIO_URL,
    src: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80'
  }
];

class Slide extends React.Component {
  constructor(props) {
    super(props);

    this.handleMouseMove = this.handleMouseMove.bind(this);
    this.handleMouseLeave = this.handleMouseLeave.bind(this);
    this.handleSlideClick = this.handleSlideClick.bind(this);
    this.handleActionClick = this.handleActionClick.bind(this);
    this.imageLoaded = this.imageLoaded.bind(this);
    this.slide = React.createRef();
  }

  handleMouseMove(event) {
    const el = this.slide.current;
    const r = el.getBoundingClientRect();

    el.style.setProperty('--x', event.clientX - (r.left + Math.floor(r.width / 2)));
    el.style.setProperty('--y', event.clientY - (r.top + Math.floor(r.height / 2)));
  }

  handleMouseLeave() {
    this.slide.current.style.setProperty('--x', 0);
    this.slide.current.style.setProperty('--y', 0);
  }

  handleSlideClick() {
    this.props.handleSlideClick(this.props.slide.index);
  }

  handleActionClick(event) {
    event.stopPropagation();
  }

  imageLoaded(event) {
    event.target.style.opacity = 1;
  }

  render() {
    const { src, button, headline, skills, index, href } = this.props.slide;
    const current = this.props.current;
    let classNames = 'slide';

    if (current === index) classNames += ' slide--current';
    else if (current - 1 === index) classNames += ' slide--previous';
    else if (current + 1 === index) classNames += ' slide--next';

    return React.createElement(
      'li',
      {
        ref: this.slide,
        className: classNames,
        onClick: this.handleSlideClick,
        onMouseMove: this.handleMouseMove,
        onMouseLeave: this.handleMouseLeave
      },
      React.createElement(
        'div',
        { className: 'slide__image-wrapper' },
        React.createElement('img', {
          className: 'slide__image',
          alt: headline,
          src: src,
          onLoad: this.imageLoaded
        })
      ),
      React.createElement(
        'article',
        { className: 'slide__content' },
        React.createElement('h2', { className: 'slide__headline' }, headline),
        React.createElement(
          'div',
          { className: 'slide__skills' },
          skills.map(skill =>
            React.createElement('span', { key: skill, className: 'skill-tag' }, skill)
          )
        ),
        React.createElement(
          'a',
          {
            className: 'slide__action btn',
            href: href,
            target: '_blank',
            rel: 'noopener noreferrer',
            onClick: this.handleActionClick
          },
          button
        )
      )
    );
  }
}

const SliderControl = ({ type, title, handleClick }) => {
  return React.createElement(
    'button',
    { className: `btn btn--${type}`, title: title, onClick: handleClick },
    React.createElement(
      'svg',
      { className: 'icon', viewBox: '0 0 24 24' },
      React.createElement('path', { d: 'M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z' })
    )
  );
};

class Slider extends React.Component {
  constructor(props) {
    super(props);

    this.state = { current: 0 };
    this.handlePreviousClick = this.handlePreviousClick.bind(this);
    this.handleNextClick = this.handleNextClick.bind(this);
    this.handleSlideClick = this.handleSlideClick.bind(this);
  }

  handlePreviousClick() {
    const previous = this.state.current - 1;

    this.setState({
      current: previous < 0 ? this.props.slides.length - 1 : previous
    });
  }

  handleNextClick() {
    const next = this.state.current + 1;

    this.setState({
      current: next === this.props.slides.length ? 0 : next
    });
  }

  handleSlideClick(index) {
    if (this.state.current !== index) {
      this.setState({ current: index });
    }
  }

  render() {
    const { current } = this.state;
    const { slides, heading } = this.props;
    const headingId = `slider-heading__${heading.replace(/\s+/g, '-').toLowerCase()}`;
    const wrapperTransform = {
      transform: `translateX(-${current * (100 / slides.length)}%)`
    };

    return React.createElement(
      'div',
      { className: 'slider', 'aria-labelledby': headingId },
      React.createElement(
        'ul',
        { className: 'slider__wrapper', style: wrapperTransform },
        React.createElement('h3', { id: headingId, className: 'visuallyhidden' }, heading),
        slides.map(slide =>
          React.createElement(Slide, {
            key: slide.index,
            slide: slide,
            current: current,
            handleSlideClick: this.handleSlideClick
          })
        )
      ),
      React.createElement(
        'div',
        { className: 'slider__controls' },
        React.createElement(SliderControl, {
          type: 'previous',
          title: 'Go to previous slide',
          handleClick: this.handlePreviousClick
        }),
        React.createElement(SliderControl, {
          type: 'next',
          title: 'Go to next slide',
          handleClick: this.handleNextClick
        })
      )
    );
  }
}

ReactDOM.render(
  React.createElement(Slider, { heading: 'Developer Skills', slides: slideData }),
  document.getElementById('app')
);