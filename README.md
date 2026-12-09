# Which side of the microbus is out of the sun?

A page that answers one question: on this microbus ride, where do I sit so the sun isn't in my face?

You enter where you're getting on and where you're going, the date and the time, and the page tells you the side and the row, and shows you where the sun is sitting on the van.

- Live version: https://wain-elshams.pages.dev/
- GitHub Pages copy: https://febronia404.github.io/sun-side-microbus/

## The idea

It came from a real microbus ride. The sun doesn't stay on one side: it moves with the clock, and the road itself turns, so the shaded side changes from one ride to the next. Working it out in my head is never accurate, so I made the page do the working out.

## What it does

- From and to with type-ahead search: type the first letters of a place and the list appears, with 69 places in it, and it accepts a name written more than one way. There's a button to swap the trip.
- Date and time, and a "now" button if the ride is right now.
- The result: where to sit, which row, and the reason in one line.
- A 3D model of a Hiace you can turn with your finger, with the sun drawn in its real position in the scene.
- The sun's bearing and altitude, plus sunrise and sunset.
- An "if you travelled at another time" table: every two hours, where the sun is and where to sit.
- A dark mode by default with a button for light, and the colours taken from the microbus's own palette.
- It installs to the phone and works with no internet after the first load.
- A feedback box that reaches the person who runs the page in one tap.

## How it works it out

Everything happens in the browser. No server, no cookies, no tracking.

- The sun's position comes from the NOAA Solar Calculator equations, and sunrise and sunset from sunrise-sunset.org.
- The real road between the two places comes from OpenStreetMap and OSRM, stored inside the page, so the seating is worked out on the road's direction piece by piece rather than on a straight line.
- It compares the sun's bearing with the road's direction: the side the sun is on is the side without shade, so the recommendation is the other side.

The calculation is approximate, and the page says so and suggests checking with your own eyes once you get on.

## Credits

- 3D model: Toyota Hiace Super GL 2018 by Abdelrahman Elbaqsawi, CC BY 4.0.
- Other images from Wikimedia Commons: Rutger van der Maar, CC BY 2.0, and Ethan Llamas, CC BY-SA 4.0.
- Road data © OpenStreetMap contributors, available under ODbL.

## Screenshots

![The result](images/01-result.png)

![Sun details and the time table](images/02-sun-table.png)

![On the phone](images/03-mobile.png)
