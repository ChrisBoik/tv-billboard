# Billboard App Features

## Auto-Scrolling Content

The billboard now features smooth, automated scrolling for slides with overflowing content:

### Enabled Slides
- **Bulletins** - Scrolls when more than 3 bulletins are present
- **Stocks** - Both local and foreign markets scroll independently when more than 4 items
- **Forex** - Scrolls when more than 4 currency pairs are shown
- **News** - Auto-cycles through news items with progress indicators

### Scroll Behavior
- **Very slow scrolling** - Content scrolls at 15-20 pixels per second for comfortable reading
- **Alternating direction** - Each time a slide is shown again, it scrolls in the opposite direction (down → up → down)
- **Initial delay** - 3 seconds before scrolling starts, allowing viewers to read the initial content
- **Smooth animation** - Uses `requestAnimationFrame` for butter-smooth 60fps scrolling
- **Hidden scrollbars** - Clean appearance without visible scrollbar UI

## Carousel Progress Indicator

The slide navigation now features a custom circular progress indicator:

### Features
- **Circular timer** - Shows time remaining until next slide with a filling circle
- **Countdown display** - Shows seconds remaining next to the progress circle
- **Active slide highlight** - Current slide is highlighted with primary color and ring
- **Manual navigation** - Click any slide name to jump directly to it

### Controls
- **Space bar** - Pause/resume the carousel
- **Arrow keys** - Navigate manually between slides (← →)
- **Click navigation** - Click any slide button to jump to it

## Slide Durations

Each slide has an optimized display duration:
- Combined Overview: 20 seconds
- Birthdays: 15 seconds
- Bulletins: 20 seconds
- Stocks: 15 seconds
- Forex: 15 seconds
- News: 25 seconds
- Video: 60 seconds

## Technical Implementation

### Auto-Scroll Hook (`useAutoScroll`)
Reusable hook that provides:
- Configurable scroll speed
- Initial delay before starting
- Direction alternation on reset
- Reset key tracking for re-entry detection
- Automatic cleanup

### Circular Progress Component
SVG-based progress indicator that:
- Shows 0-100% progress
- Smooth CSS transitions
- Customizable size and stroke width
- Uses primary theme color

## Usage Notes

- Auto-scrolling only activates when content exceeds the visible area
- Scroll direction alternates each time the slide is visited
- Progress indicator shows real-time countdown
- All animations are optimized for TV displays (no flash, smooth movement)
