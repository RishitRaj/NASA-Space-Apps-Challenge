 // Create animated starfield
        function createStars() {
            const starsContainer = document.getElementById('stars');
            const numStars = 100;
            
            for (let i = 0; i < numStars; i++) {
                const star = document.createElement('div');
                star.className = 'star';
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 100 + '%';
                star.style.width = Math.random() * 3 + 1 + 'px';
                star.style.height = star.style.width;
                star.style.animationDelay = Math.random() * 3 + 's';
                starsContainer.appendChild(star);
            }
        }

        // Page navigation
        function showPage(pageId) {
            const pages = document.querySelectorAll('.page');
            const navButtons = document.querySelectorAll('.nav-btn');
            
            pages.forEach(page => page.classList.remove('active'));
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            document.getElementById(pageId).classList.add('active');
            
            // Add active class to corresponding nav button
            if (pageId === 'home') {
                document.querySelector('.home-btn').classList.add('active');
            } else if (pageId === 'cupola') {
                document.querySelectorAll('.nav-btn')[1].classList.add('active');
            } else if (pageId === 'weightless') {
                document.querySelectorAll('.nav-btn')[2].classList.add('active');
            }
            
            // Restart physics simulation when entering weightlessness page
            if (pageId === 'weightless' && !animationFrameId) {
                startPhysicsSimulation();
            }
        }

        // Video data focused on astronaut sensory experiences at the cupola
        const videos = [
            {
                title: "Look Back at Earth with NASA Astronaut Andrew Morgan",
                youtubeId: "lQlYG8hOgAs",
                description: "Join NASA astronaut Andrew Morgan as he shares his personal experience looking back at Earth from the International Space Station. From the cupola, astronauts like Morgan witness our planet in a way that fundamentally changes their perspective on life, humanity, and our place in the cosmos. Morgan describes the profound emotional impact of seeing Earth floating in the darkness of space - a fragile blue marble that contains everything we've ever known. This personal account captures the sensory experience of being at the cupola, where astronauts can spend hours simply watching our planet rotate below, taking in the breathtaking views of continents, oceans, and weather systems. The cupola's seven windows provide a 360-degree view that allows astronauts to observe Earth from every angle, creating an immersive experience that many describe as spiritual. Morgan's reflections help us understand the Overview Effect - the cognitive shift that occurs when seeing Earth from space - and how this unique vantage point inspires astronauts to become advocates for environmental protection and global unity. Through his eyes, we gain insight into what it truly means to look back at our home planet from 400 kilometers above, floating in the vast emptiness of space."
            },
            {
                title: "Space Station Fish-Eye Fly-Through 4K",
                youtubeId: "DhmdyQdu96M",
                description: "Experience a unique fish-eye perspective as the camera takes you on a fly-through journey of the International Space Station's interior modules and through the cupola. This immersive 4K video uses a fish-eye lens to capture the curved architecture and confined spaces of the ISS, giving viewers a sense of what it's like to float freely through the station's connected modules. The journey takes you past equipment racks, sleeping quarters, exercise areas, and eventually to the crown jewel of the station - the cupola with its spectacular views of Earth. The fish-eye effect enhances the sense of three-dimensional space and helps viewers understand the unique environment astronauts navigate daily in microgravity. As the camera glides through narrow passages and opens into larger modules, you get a visceral sense of the station's layout and how astronauts move through their orbital home. The video culminates at the cupola, where the fish-eye lens captures an even more dramatic view of Earth's curvature and the thin blue line of our atmosphere. This perspective helps ground-based audiences understand the physical reality of living and working in space, where every surface can be a floor, ceiling, or wall depending on your orientation in weightlessness."
            },
            {
                title: "Flying Over the Earth at Night",
                youtubeId: "zIqG42AD4Gw",
                description: "Witness the mesmerizing sight of Earth at night as the ISS flies over illuminated cities, coastlines, and human settlements spread across the dark continents below. This video captures one of the most emotionally powerful views from the cupola - the gentle glow of billions of lights representing human civilization as seen from space. As the station orbits at 27,600 km/h, the nighttime Earth reveals intricate patterns of light that trace highways, outline coastlines, and cluster in major metropolitan areas. From this altitude, national borders disappear, replaced by organic networks of light that show how human communities are interconnected across vast distances. Astronauts describe nighttime passes as particularly moving, as they can see evidence of human activity, commerce, and daily life playing out below in the form of city grids, airport runways, shipping lanes, and illuminated fishing fleets. The contrast between the brilliant lights of civilization and the deep black of the oceans creates a striking visual that helps astronauts understand humanity's footprint on Earth. This perspective has inspired many crew members to advocate for sustainable development and international cooperation, as they witness firsthand how we all share one planetary home illuminated against the darkness of space."
            },
            {
                title: "See the ISS Amazing Cupola View of Earth",
                youtubeId: "fZ4aD6_YJSs",
                description: "Experience the stunning view from the ISS cupola, the seven-windowed observatory that serves as the station's 'window to the world.' This video showcases the incredible panoramic perspectives that astronauts enjoy from this unique vantage point 400 kilometers above Earth. The cupola was specifically designed to provide astronauts with unobstructed views for robotic operations, spacewalk monitoring, and Earth observation, but it has become so much more - it's the emotional and spiritual center of the station. Through these windows, crew members witness the full majesty of our planet: swirling cloud formations, vast oceans reflecting sunlight, snow-capped mountain ranges, sprawling deserts, and the delicate blue haze of our atmosphere against the black void of space. The cupola allows astronauts to see Earth's curvature clearly, emphasizing our planet's spherical nature and finite size. Many astronauts report spending their free time in the cupola, drawn by its peaceful atmosphere and transformative views. The experience of floating weightlessly in this observatory while watching Earth rotate below creates a unique combination of sensory inputs that cannot be replicated anywhere else. This video helps viewers understand why the cupola is considered the most coveted spot on the ISS - a place where astronauts can contemplate the beauty and fragility of our home planet."
            },
            {
                title: "ISS Time-lapse Cupola View",
                youtubeId: "N19ZqOCZ5xU",
                description: "This stunning time-lapse compilation captures hours of footage from the cupola, condensed to show Earth's dynamic motion as the ISS completes multiple orbits. The time-lapse format reveals patterns and movements that are difficult to perceive in real-time - the rotation of Earth beneath the station, the rapid progression of day into night and back again, the movement of weather systems, and the changing angle of sunlight across the planet's surface. As the station travels at over 27,000 km/h, completing one orbit every 90 minutes, the time-lapse shows how quickly continents, oceans, and cloud formations slide past the cupola windows. Viewers can observe the terminator line - the boundary between day and night - sweeping across the planet, creating spectacular sunrise and sunset effects every 45 minutes. The video captures the mesmerizing dance of shadows and light across mountain ranges, the glint of sunlight off ocean surfaces, and the transition from daytime landscapes to nighttime city lights. This accelerated perspective helps viewers understand the scale and speed of the ISS's orbit while showcasing the diverse beauty of Earth's geography and atmosphere. For astronauts, these time-lapse sequences represent hours spent at the cupola, watching their home planet in a state of meditative observation that many describe as the most profound experience of their space missions."
            }
        ];

        // Video selection
        function selectVideo(index, button) {
            const buttons = document.querySelectorAll('.video-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const video = videos[index];
            const youtubeFrame = document.getElementById('youtubeVideo');
            youtubeFrame.src = `https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1`;
            
            document.getElementById('videoTitle').textContent = video.title;
            document.querySelector('#videoDescription .video-description').textContent = video.description;
        }

        // ======= Weightlessness simulation (fixed) =======
        let gravityOn = false;
        let animationFrameId = null;

        // Use Map instead of WeakMap so we can iterate and forEach
        const physicsState = new Map();

        function initWeightlessness() {
            const container = document.getElementById('weightlessContainer');
            const objects = Array.from(container.querySelectorAll('.floating-object'));

            objects.forEach(obj => {
                // ensure style left/top are numeric values
                if (!obj.style.left) obj.style.left = obj.offsetLeft + 'px';
                if (!obj.style.top) obj.style.top = obj.offsetTop + 'px';

                const left = parseFloat(obj.style.left) || 0;
                const top = parseFloat(obj.style.top) || 0;
                const w = obj.offsetWidth || 60;
                const h = obj.offsetHeight || 60;

                const state = {
                    x: left,
                    y: top,
                    vx: (Math.random() - 0.5) * 1.2,
                    vy: (Math.random() - 0.5) * 1.2,
                    angle: 0,
                    av: (Math.random() - 0.5) * 0.6,
                    dragging: false,
                    pointerId: null,
                    offsetX: 0,
                    offsetY: 0,
                    lastPointerX: 0,
                    lastPointerY: 0,
                    radius: Math.max(w, h) * 0.45
                };

                physicsState.set(obj, state);

                // enable pointer handling
                obj.style.touchAction = 'none';
                obj.addEventListener('pointerdown', objectPointerDown);
            });

            // global listeners
            window.addEventListener('pointermove', globalPointerMove);
            window.addEventListener('pointerup', globalPointerUp);
            window.addEventListener('pointercancel', globalPointerUp);

            if (!animationFrameId) startPhysicsSimulation();
        }

        function objectPointerDown(e) {
            e.preventDefault();
            const obj = e.currentTarget;
            const state = physicsState.get(obj);
            if (!state) return;

            state.dragging = true;
            state.pointerId = e.pointerId;
            const crect = document.getElementById('weightlessContainer').getBoundingClientRect();
            const left = parseFloat(obj.style.left) || 0;
            const top = parseFloat(obj.style.top) || 0;
            // offset of pointer relative to object top-left
            state.offsetX = e.clientX - (crect.left + left);
            state.offsetY = e.clientY - (crect.top + top);
            state.lastPointerX = e.clientX;
            state.lastPointerY = e.clientY;

            obj.style.zIndex = 1000;
            obj.style.transition = 'none';
            if (obj.setPointerCapture) {
                try { obj.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            }
        }

        function globalPointerMove(e) {
            // iterate Map entries
            for (const [obj, state] of physicsState) {
                if (state.dragging && state.pointerId === e.pointerId) {
                    e.preventDefault();
                    const container = document.getElementById('weightlessContainer');
                    const crect = container.getBoundingClientRect();

                    let nx = e.clientX - crect.left - state.offsetX;
                    let ny = e.clientY - crect.top - state.offsetY;

                    const maxX = Math.max(0, crect.width - obj.offsetWidth);
                    const maxY = Math.max(0, crect.height - obj.offsetHeight);
                    nx = Math.max(0, Math.min(maxX, nx));
                    ny = Math.max(0, Math.min(maxY, ny));

                    obj.style.left = nx + 'px';
                    obj.style.top = ny + 'px';

                    // flick velocity based on pointer delta
                    const dx = e.clientX - state.lastPointerX;
                    const dy = e.clientY - state.lastPointerY;
                    state.vx = dx * 0.25;
                    state.vy = dy * 0.25;

                    // rotation
                    state.angle += dx * 0.08;
                    state.av = state.av * 0.9 + dx * 0.002;

                    state.lastPointerX = e.clientX;
                    state.lastPointerY = e.clientY;
                }
            }
        }

        function globalPointerUp(e) {
            for (const [obj, state] of physicsState) {
                if (state.dragging && state.pointerId === e.pointerId) {
                    state.dragging = false;
                    state.pointerId = null;
                    if (obj.releasePointerCapture) {
                        try { obj.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
                    }
                    obj.style.zIndex = 'auto';
                    obj.style.transition = '';
                }
            }
        }

        // collision resolver (circle approx)
        function resolveCollisions(items) {
            const n = items.length;
            for (let i = 0; i < n; i++) {
                for (let j = i + 1; j < n; j++) {
                    const a = items[i], b = items[j];
                    const sa = physicsState.get(a), sb = physicsState.get(b);
                    if (!sa || !sb) continue;
                    if (sa.dragging || sb.dragging) continue;

                    const ax = sa.x + a.offsetWidth / 2;
                    const ay = sa.y + a.offsetHeight / 2;
                    const bx = sb.x + b.offsetWidth / 2;
                    const by = sb.y + b.offsetHeight / 2;
                    const dx = bx - ax, dy = by - ay;
                    const dist = Math.hypot(dx, dy);
                    const minD = sa.radius + sb.radius;
                    if (dist > 0 && dist < minD) {
                        const overlap = (minD - dist) / 2;
                        const nx = dx / dist, ny = dy / dist;
                        sa.x -= nx * overlap;
                        sa.y -= ny * overlap;
                        sb.x += nx * overlap;
                        sb.y += ny * overlap;

                        // velocity exchange along normal (simple)
                        const relVx = sb.vx - sa.vx;
                        const relVy = sb.vy - sa.vy;
                        const relN = relVx * nx + relVy * ny;
                        if (relN < 0) {
                            const e = 0.7; // restitution
                            const j = -(1 + e) * relN / 2;
                            sa.vx -= j * nx;
                            sa.vy -= j * ny;
                            sb.vx += j * nx;
                            sb.vy += j * ny;
                        }
                    }
                }
            }
        }

        // main physics step
        function stepPhysics() {
            const container = document.getElementById('weightlessContainer');
            if (!container) return;
            const crect = container.getBoundingClientRect();
            const objects = Array.from(container.querySelectorAll('.floating-object'));

            // integrate each
            for (const obj of objects) {
                const state = physicsState.get(obj);
                if (!state) continue;

                if (!state.dragging) {
                    // gravity or small drift
                    if (gravityOn) state.vy += 0.35;
                    else {
                        state.vx += (Math.random() - 0.5) * 0.02;
                        state.vy += (Math.random() - 0.5) * 0.02;
                    }

                    state.x += state.vx;
                    state.y += state.vy;

                    state.angle += state.av;
                    state.av *= 0.999;

                    const maxX = crect.width - obj.offsetWidth;
                    const maxY = crect.height - obj.offsetHeight;

                    if (state.x < 0) { state.x = 0; state.vx *= -0.65; state.av *= 0.9; }
                    if (state.x > maxX) { state.x = maxX; state.vx *= -0.65; state.av *= 0.9; }
                    if (state.y < 0) { state.y = 0; state.vy *= -0.65; state.av *= 0.9; }

                    if (state.y > maxY) {
                        state.y = maxY;
                        state.vy *= gravityOn ? -0.45 : -0.6;
                        state.vx *= 0.98;
                        if (gravityOn && Math.abs(state.vy) < 0.7) {
                            state.vy = 0;
                            state.vx *= 0.95;
                        }
                    }

                    state.vx *= 0.996;
                    state.vy *= 0.996;

                    obj.style.left = state.x + 'px';
                    obj.style.top = state.y + 'px';
                    obj.style.transform = `rotate(${state.angle}deg)`;
                } else {
                    // keep state synced while dragging
                    state.x = parseFloat(obj.style.left) || state.x;
                    state.y = parseFloat(obj.style.top) || state.y;
                }
            }

            // collisions
            resolveCollisions(objects);

            animationFrameId = requestAnimationFrame(stepPhysics);
        }

        function startPhysicsSimulation() {
            if (!animationFrameId) {
                animationFrameId = requestAnimationFrame(stepPhysics);
            }
        }

        function stopPhysicsSimulation() {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }
        }

        // toggle gravity
        function toggleGravity() {
            gravityOn = !gravityOn;
            const btn = document.getElementById('gravityBtn');

            if (gravityOn) {
                btn.textContent = 'Turn Gravity OFF 🚀';
                btn.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)';
                // nudge objects down to start fall and remove float CSS animations
                document.querySelectorAll('.floating-object').forEach(o => {
                    const s = physicsState.get(o);
                    if (s && !s.dragging) s.vy += 1.0;
                    o.classList.remove('floating-animation');
                });
            } else {
                btn.textContent = 'Turn Gravity ON 🌍';
                btn.style.background = 'linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)';
                document.querySelectorAll('.floating-object').forEach(o => {
                    const s = physicsState.get(o);
                    if (s && !s.dragging) s.vy -= 0.6;
                    if (!o.classList.contains('rotating')) o.classList.add('floating-animation');
                });
            }
        }

        // Initialize everything when page loads
        document.addEventListener('DOMContentLoaded', function() {
            createStars();
            initWeightlessness();
            // Set home button as active by default
            document.querySelector('.home-btn').classList.add('active');
        });