# Third-party software

chess.js 1.4.0 by Jeff Hlywa
https://github.com/jhlywa/chess.js

Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice,
   this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
POSSIBILITY OF SUCH DAMAGE.


## Hallmark design scaffolding

`tokens.css` and `base.css` adapt the Hallmark v2.0.0 design scaffold and checks.
Source: https://github.com/Nutlope/hallmark

MIT License

Copyright (c) 2026 Hallmark contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Immersive world dependencies

- React Three Fiber 9.8.2 — MIT, https://github.com/pmndrs/react-three-fiber
- Drei 10.7.9 — MIT, https://github.com/pmndrs/drei
- Three.js 0.187.0 — MIT, https://github.com/mrdoob/three.js
- Motion / existing Framer Motion — MIT, https://github.com/motiondivision/motion
- jsdom 27.4.0 — MIT, test-only, https://github.com/jsdom/jsdom

World geometry, avatars and props are original procedural meshes in this repository; no third-party GLB or paid template was copied. Existing generated garden/activity imagery remains configured in its asset registry.

Magic UI (MIT), Theatre.js (Apache-2.0), React Bits, Aceternity UI and GSAP were inspected as references. No implementation code from the latter three was copied because their exact applicable component/package licenses were not established during this pass. No additional runtime dependency was added for any of these references. Hallmark attribution above remains applicable to the earlier design work.

### 2D revision

React Three Fiber, Drei, Three.js and their typings were removed from active dependencies when the user requested an illustrated 2D world. Their notices above describe the earlier historical implementation. The current garden reuses existing artwork, shared original SVG decorations and the existing Motion/Lucide dependencies.
