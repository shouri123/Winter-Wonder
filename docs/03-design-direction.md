# 03 — Design Direction: The Winter Atlas

**Creative platform:** Northlight / Hearthlight  
**Art direction:** Cinematic winter field guide meets a contemporary editorial travel journal  
**Status:** Recommended direction for high-fidelity exploration and implementation  
**Canonical tokens:** [`../DESIGN.md`](../DESIGN.md)

## 1. The creative brief

Winter Wonder should not look like a Christmas landing-page template. It should feel like a place: a winter world with its own atmosphere, visual grammar, and small discoveries.

The chosen direction is **The Winter Atlas**. Imagine a beautifully art-directed field guide to a winter landscape: a quiet alpine night, a distant North Pole settlement, tracks through fresh snow, a warm cabin window, a paper map marked with places worth visiting, and a handful of interactive keepsakes.

The site moves between two emotional temperatures:

- **Northlight:** deep evergreen shadows, glacier blue, moonlit snow, distant mountains, and a sense of scale.
- **Hearthlight:** warm paper, amber lantern light, timber, personal notes, recipes, and small human details.

These are not separate themes. They are two sides of the same world. A visitor should feel a coherent journey from the first viewport to the final interaction.

### Positioning line

**A winter world to wander, make, and remember.**

Alternative campaign copy can be explored, but do not use generic phrases such as “Experience the magic” as the main identity.

## 2. Visual thesis

The design gets its memorability from contrast and composition, not from the number of effects.

| Dimension | Direction |
|---|---|
| Atmosphere | Nocturnal alpine landscape; quiet settlement; snowfall; warm interior windows |
| Material language | Snow, frosted glass, dark timber, paper, brushed silver, ice |
| Palette | Evergreen-black, snow-paper, glacier, hearth gold, rare berry |
| Typography | Expressive editorial serif paired with a precise humanist sans |
| Composition | Full-bleed scenes, asymmetrical editorial spreads, open negative space, controlled overlaps |
| Graphic motif | Winter atlas contours, route marks, subtle coordinates, field-note annotations |
| Motion | Slow camera-like depth, purposeful reveals, tactile object response, short UI feedback |
| Sound | Optional, quiet winter ambience; never required and never autoplayed |
| Personality | Curious, composed, premium, intimate, quietly playful |

Do not turn map contours, coordinates, labels, snowflakes, glows, or grain into a wallpaper pattern. Each graphic device needs a content or navigation purpose.

## 3. Three art-direction explorations

The agent should sketch at least three materially different directions before committing to the page-level treatment. These are constrained explorations, not permission to mix every style.

### A. The Winter Atlas — selected direction

A nocturnal, cinematic winter world framed like a field guide. Strong editorial typography sits over or beside cinematic landscapes. Warm light marks places to explore. Paper chapters give the visitor a breathing space between immersive sections.

**Strength:** strongest fit for the current brand, seasonal storytelling, and signature experiences.  
**Use:** homepage, North Pole, stories, gallery, and all experience pages.

### B. The Hearth Archive — secondary exploration

A warm, tactile archive of letters, recipes, illustrations, and seasonal keepsakes. Paper textures and archival photography lead. Dark cinematic scenes appear as occasional contrast.

**Strength:** personal, warm, and ideal for the Card Studio.  
**Use selectively:** cards, recipes, wishes, and story details. Do not let it replace the larger winter world.

### C. The Frozen Observatory — experimental exploration

A more abstract world of aurora, ice structures, dark skies, generative light, and scientific/astronomical precision. Motion and 3D have a stronger role.

**Strength:** high visual impact and useful for one experimental scene.  
**Constraint:** not the default whole-site aesthetic. It risks becoming a generic dark/WebGL showcase if overused.

**Decision:** use A as the system-wide visual identity, borrow B for intimate editorial modules, and reserve C for a single optional experimental experience.

## 4. Homepage art direction

### Hero: a threshold into the winter world

The opening viewport should feel like arriving at a place, not reading a product pitch.

**Recommended composition**

- A cinematic landscape or environment with a clear focal point: a settlement, cabin, path, mountain pass, or lit winter structure.
- Large, confident display headline with a broad enough measure to avoid accidental six-line wrapping.
- Concise supporting copy, one primary CTA, and one quieter route into the experience.
- Optional restrained snow layer or camera-like parallax. Neither may block content.
- A small navigation system that remains visually quiet over the scene and becomes solid after the hero if contrast requires it.
- An explicit scroll cue only if the page benefits from it.

**The hero must not contain** a countdown, multiple feature cards, a dense stats strip, floating badges, several competing CTAs, and a full-screen 3D object all at once.

**Copy direction**

Primary proposal: **“A winter world to wander.”**  
Supporting line: “Follow the lights, discover quiet traditions, and make a little something to keep.”  
Primary action: “Enter the atlas”.  
Secondary action: “Explore the experiences”.

These are draft content directions; refine them against the final page composition rather than treating them as locked marketing copy.

## 5. Homepage narrative and section rhythm

The homepage should behave like a sequence of editorial chapters. Each chapter has a different layout architecture.

1. **Arrival / Hero** — establish the world and the first destination.
2. **A note from the North** — concise statement of the experience, on a warmer paper surface.
3. **Places to discover** — three large, distinct experience previews; avoid identical tiles.
4. **Through the snowline** — image-led panoramic or split narrative that creates scale.
5. **Winter field notes** — selected stories and traditions in an editorial reading layout.
6. **The season, in moments** — events and countdown treated as a calm timeline, not an ecommerce product grid.
7. **The keepsake room** — Card Studio is the primary conversion/action moment.
8. **A final light in the distance** — a concise closing CTA and thoughtful footer.

The existing reindeer, recipe, quiz, and gift inspiration content should be retained only where it reinforces this narrative. Do not preserve every existing section at the cost of pacing or clarity.

## 6. Signature experience art direction

### North Pole / Winter Atlas

A compact illustrated map or environment with a handful of discoverable locations. Use topographic contour lines, route marks, and warm points of light to guide attention. Each destination must also appear in a semantic list for keyboard and screen-reader access.

### Christmas Card Studio

The emotional centre of the experience. Treat the editor as a small print studio: template selection, live card preview, recipient/message/signature controls, and a clear export/share action. The preview is the visual hero; controls should be a quiet, well-grouped side panel or bottom sheet on mobile.

### Snow Globe

A single carefully composed object on a quiet stage. The globe should have convincing glass, contained snowfall, and a warm interior focal point. A shake control triggers a short burst, then the snow settles. The button alternative is essential; do not rely on device motion.

### Tree Studio

A sculptural tree with deliberate ornament placement. The interaction should feel tactile but precise: select ornament, tap the target placement, remove, undo, reset. Start with a 2.5D/DOM prototype and graduate to full 3D only after validating touch usability and asset cost.

### Gallery

A curated visual sequence with a strong art-directed opening image, deliberate crops, caption hierarchy, and accessible controls. Do not present an endless carousel of unrelated stock images.

### Stories / recipes / characters

Treat as editorial content with proper reading width, typographic hierarchy, image captions, and source notes for factual claims. The character content can be playful without turning the whole page into cartoon UI.

## 7. Reference research and what to learn

The 20-repository PDF is a tool and technique map, not a visual template. Use it to improve art direction, component quality, motion, and validation. The PDF's pages 2–5 group the resources by design direction, capture, components, motion, and testing; page 6 recommends a three-step workflow: choose a direction, build with real components, then inspect the result in a browser.

| Reference / tool | Study | Project application |
|---|---|---|
| Anthropic `frontend-design` | Subject-specific art direction, bold but disciplined choices, real content, anti-generic critique | Primary design brief and page composition skill |
| UI UX Pro Max | Structured palette/type/style exploration and UX checks | Validate the selected type, color, layout, and accessibility system |
| Google Stitch Skills | Rapid screen exploration before coding | Optional early wireframe / screen study; requires Stitch access and MCP setup |
| Meta Astryx | Consistent reusable React components | Evaluate selectively; PDF marks it as beta and React 19-dependent |
| Vercel agent-browser | Browser screenshots, layout snapshots, console checks | Visual review loop after implementation |
| taste-skill | Art direction, reference comparison, grid and motion critique | Optional creative review; do not follow rigid randomized prescriptions over this brief |
| awesome-design-md | Existing brand systems and token documentation | Study how to express a clear design contract |
| ai-website-cloner-template + Firecrawl | Reference capture and structural analysis | Study references; never copy assets, text, or proprietary layouts wholesale |
| shadcn/ui | Accessible, ownable component primitives | Base for dialogs, menus, forms, and controls |
| Magic UI / 21st.dev Magic MCP | Curated landing-page motion and component discovery | Use one suitable component at a time; restyle to this system |
| HeroUI | Alternative React component system | Evaluate only if it solves a concrete need; do not combine component kits indiscriminately |
| Lucide | Consistent icon family | Use as the single icon language |
| React Bits / Motion Primitives | Interaction and animation references | Adapt selected patterns, do not paste large effects without purpose |
| Motion | React state-transition animation | Optional for component transitions not covered by CSS/GSAP |
| Chrome DevTools MCP / Playwright MCP | Console, performance, interaction and user-flow checks | Choose the available browser-validation path; do not require both |

The reference PDF records star counts and licenses as a snapshot checked 7 December 2026. Popularity is not a quality metric; do not encode star counts in project decisions. Verify the current repository, release, license, framework compatibility, and activity before adding a dependency.

## 8. Design process

For every significant screen or feature:

1. Read this file and the relevant product/feature requirements.
2. Run the UI Skills router and select the smallest useful skill set (normally one; never more than three).
3. Write a short design plan: audience/task, visual concept, focal point, composition, type, palette, interaction, responsive changes, fallback.
4. Produce a low-fidelity layout or reference board before implementation where the screen is novel.
5. Build the semantic DOM and accessible structure first.
6. Add the visual treatment and motion system.
7. Inspect screenshots at desktop, tablet, and mobile sizes.
8. Critique the result against this brief and remove unnecessary ornament.
9. Re-test keyboard, reduced motion, loading, error, and low-performance states.

## 9. Required design deliverables before full implementation

- `DESIGN.md` token system (this file is canonical).
- Desktop and mobile hero compositions.
- Homepage section storyboard / wireframe.
- North Pole / experience hub concept.
- Card Studio editor and exported-card preview.
- Snow Globe idle/active/reduced-motion states.
- Tree Studio selected/placed/reset states.
- Navigation, dialog, toast, and form states.
- One art-directed asset board with source/licence notes.

## 10. Approval checklist

Approve the direction only when:

- the first viewport has one memorable focal point;
- the art direction is recognizably Winter Wonder rather than a generic Christmas template;
- all sections share the same material, color, and typography language without repeating the same layout;
- one signature interactive experience is clearly more memorable than the decorative effects around it;
- mobile is art-directed rather than merely compressed;
- the no-WebGL and reduced-motion versions still feel intentionally designed;
- the visual direction supports the actual content, not placeholder text.

**Final creative rule:** spend the boldness in one or two places. Let the rest of the page be quiet enough for those moments to matter.
