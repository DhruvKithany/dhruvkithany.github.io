import os
import re
import json
import shared_components

ROOT = os.path.dirname(os.path.abspath(__file__))

# -------------------------------------------------------------
# SHARED MARKUP BLOCKS (Imported from shared_components.py)
# -------------------------------------------------------------
SHARED_NAV = shared_components.get_shared_nav()
SHARED_CONTROLS = shared_components.get_shared_controls()
SHARED_HEADER = shared_components.get_shared_header()
SHARED_MODAL = shared_components.get_shared_modal()
SHARED_FOOTER = shared_components.get_shared_footer()

def build_home():
    print("Building index.html (Home)...")
    
    # 2. Selected Work
    selected_work_html = """        <section id="work" class="section-wrap" data-section="projects">
          <div id="projects" class="anchor-target"></div>
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="proj-crossbar" data-layer="3" data-section="compute"></span>Selected Work</h2>
            <p class="section-desc">Production multi-agent enterprise systems, high-throughput signal pipelines, and low-level bytecode execution engines.</p>
          </div>

          <div class="editorial-project-list">
            <a href="siris.html" class="editorial-project-row" aria-label="SIRIS: Production Multi-Agent RAG Assistant case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-siris" data-layer="1" data-section="compute" data-date="2026"></span>
                <h3 class="editorial-project-title">SIRIS: Production Multi-Agent RAG Assistant</h3>
                <p class="editorial-project-outcome">Production intent router and multi-agent system automating enterprise governance workflows with user-delegated Microsoft Entra ID scoping.</p>
              </div>
              <div class="editorial-project-media editorial-project-media--diagram">
                <div class="siris-arch-diagram" id="siris-arch-diagram">
                  <svg class="siris-svg siris-svg--desktop" viewBox="0 0 640 310" width="640" height="310" role="img" aria-label="SIRIS architecture: Query with Entra ID token crosses the user-token trust boundary into the ARB Intent Router, classifying into three intent lanes for scoped retrieval across 6 isolated SharePoint indexes.">
                    <defs>
                      <marker id="siris-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 0.5 L 5.5 3 L 0 5.5 z" fill="currentColor" />
                      </marker>
                    </defs>

                    <!-- Trust Boundary -->
                    <rect class="siris-boundary" x="158" y="24" width="468" height="232" fill="none" stroke-dasharray="4 4" />
                    <text class="siris-lbl siris-lbl--xs" x="168" y="38">scoped to user token</text>

                    <!-- Step Markers -->
                    <text class="siris-step" x="14" y="106">01</text>
                    <text class="siris-step" x="180" y="64">02</text>
                    <text class="siris-step" x="356" y="64">03</text>
                    <text class="siris-step" x="536" y="64">04</text>

                    <!-- 01: Entry -->
                    <g class="siris-comp" data-comp="entry">
                      <text class="siris-lbl siris-lbl--main" x="14" y="132">Query + Entra ID</text>
                      <text class="siris-lbl siris-lbl--sub" x="14" y="146">User.Delegated scope</text>
                      <line class="siris-underline" x1="14" y1="136" x2="128" y2="136" />
                    </g>

                    <!-- Edge 01 -> 02 -->
                    <g class="siris-edge" data-for="entry router" style="--draw-delay: 0ms;">
                      <path class="siris-conn" d="M 132 132 L 180 132" marker-end="url(#siris-arrow)" />
                      <line class="siris-tick" x1="158" y1="129" x2="158" y2="135" />
                      <text class="siris-edge-lbl" x="156" y="123" text-anchor="middle">token + query</text>
                    </g>

                    <!-- 02: Router (Largest, L-shaped gold corner brackets) -->
                    <g class="siris-comp siris-comp--router" data-comp="router">
                      <path class="siris-bracket" d="M 184 110 L 184 102 L 192 102" />
                      <path class="siris-bracket" d="M 314 102 L 322 102 L 322 110" />
                      <path class="siris-bracket" d="M 184 154 L 184 162 L 192 162" />
                      <path class="siris-bracket" d="M 314 162 L 322 162 L 322 154" />
                      <text class="siris-lbl siris-lbl--main" x="253" y="126" text-anchor="middle">ARB Intent Router</text>
                      <text class="siris-lbl siris-lbl--sub" x="253" y="142" text-anchor="middle">classification only, 0 sources</text>
                    </g>

                    <!-- Annotation next to router -->
                    <g class="siris-note" style="--fade-delay: 420ms;">
                      <path class="siris-leader" d="M 253 166 L 253 190 L 236 190" />
                      <text class="siris-lbl siris-lbl--note" x="168" y="204">classifies intent, retrieves nothing</text>
                    </g>

                    <!-- Edge 02 -> 03 -->
                    <g class="siris-edge" data-for="router lane1 lane2 lane3" style="--draw-delay: 220ms;">
                      <path class="siris-conn" d="M 326 132 L 352 132" marker-end="url(#siris-arrow)" />
                      <path class="siris-conn" d="M 339 132 L 339 87 Q 339 84 342 84 L 352 84" marker-end="url(#siris-arrow)" />
                      <path class="siris-conn" d="M 339 132 L 339 177 Q 339 180 342 180 L 352 180" marker-end="url(#siris-arrow)" />
                      <text class="siris-edge-lbl" x="339" y="76" text-anchor="middle">intent label</text>
                    </g>

                    <!-- 03: Three Intent Lanes -->
                    <g class="siris-comp" data-comp="lane1">
                      <text class="siris-lbl siris-lbl--main" x="356" y="88">Standards / Principles</text>
                      <line class="siris-underline" x1="356" y1="92" x2="492" y2="92" />
                    </g>
                    <g class="siris-comp" data-comp="lane2">
                      <text class="siris-lbl siris-lbl--main" x="356" y="136">Exceptions / PtBs</text>
                      <line class="siris-underline" x1="356" y1="140" x2="466" y2="140" />
                    </g>
                    <g class="siris-comp" data-comp="lane3">
                      <text class="siris-lbl siris-lbl--main" x="356" y="184">Roadmaps / PPDs</text>
                      <line class="siris-underline" x1="356" y1="188" x2="460" y2="188" />
                    </g>

                    <!-- Edge 03 -> 04 -->
                    <g class="siris-edge" data-for="lane1 indexes" style="--draw-delay: 440ms;">
                      <path class="siris-conn" d="M 496 84 L 512 84 Q 515 84 515 81 L 515 74 Q 515 71 518 71 L 532 71" marker-end="url(#siris-arrow)" />
                      <path class="siris-conn" d="M 496 84 L 512 84 Q 515 84 515 87 L 515 92 Q 515 95 518 95 L 532 95" marker-end="url(#siris-arrow)" />
                      <text class="siris-edge-lbl" x="515" y="62" text-anchor="middle">scoped retrieval</text>
                    </g>
                    <g class="siris-edge" data-for="lane2 indexes" style="--draw-delay: 500ms;">
                      <path class="siris-conn" d="M 470 132 L 512 132 Q 515 132 515 129 L 515 122 Q 515 119 518 119 L 532 119" marker-end="url(#siris-arrow)" />
                      <path class="siris-conn" d="M 470 132 L 512 132 Q 515 132 515 135 L 515 140 Q 515 143 518 143 L 532 143" marker-end="url(#siris-arrow)" />
                    </g>
                    <g class="siris-edge" data-for="lane3 indexes" style="--draw-delay: 560ms;">
                      <path class="siris-conn" d="M 464 180 L 512 180 Q 515 180 515 177 L 515 170 Q 515 167 518 167 L 532 167" marker-end="url(#siris-arrow)" />
                      <path class="siris-conn" d="M 464 180 L 512 180 Q 515 180 515 183 L 515 188 Q 515 191 518 191 L 532 191" marker-end="url(#siris-arrow)" />
                    </g>

                    <!-- 04: 6 Isolated SharePoint Indexes -->
                    <g class="siris-comp" data-comp="indexes">
                      <rect class="siris-slot" x="536" y="64" width="14" height="14" /><text class="siris-idx-lbl" x="556" y="74">idx 1</text>
                      <rect class="siris-slot" x="536" y="88" width="14" height="14" /><text class="siris-idx-lbl" x="556" y="98">idx 2</text>
                      <rect class="siris-slot" x="536" y="112" width="14" height="14" /><text class="siris-idx-lbl" x="556" y="122">idx 3</text>
                      <rect class="siris-slot" x="536" y="136" width="14" height="14" /><text class="siris-idx-lbl" x="556" y="146">idx 4</text>
                      <rect class="siris-slot" x="536" y="160" width="14" height="14" /><text class="siris-idx-lbl" x="556" y="170">idx 5</text>
                      <rect class="siris-slot" x="536" y="184" width="14" height="14" /><text class="siris-idx-lbl" x="556" y="194">idx 6</text>
                      <text class="siris-lbl siris-lbl--sub" x="536" y="214">6 SharePoint indexes</text>
                    </g>

                    <!-- Annotation next to indexes -->
                    <g class="siris-note" style="--fade-delay: 640ms;">
                      <path class="siris-leader" d="M 543 220 L 543 236 L 526 236" />
                      <text class="siris-lbl siris-lbl--note" x="358" y="239">per-user RBAC, no cross-index access</text>
                    </g>

                    <!-- Title Block (Bottom Right) -->
                    <g class="siris-title-block">
                      <line class="siris-title-rule" x1="486" y1="270" x2="626" y2="270" />
                      <text class="siris-lbl siris-lbl--xs" x="626" y="284" text-anchor="end">SIRIS / system overview</text>
                      <text class="siris-lbl siris-lbl--sub" x="626" y="298" text-anchor="end">illustrative, simplified</text>
                    </g>
                  </svg>

                  <!-- Mobile Top-to-Bottom SVG (<768px) -->
                  <svg class="siris-svg siris-svg--mobile" viewBox="0 0 340 430" width="340" height="430" aria-hidden="true">
                    <defs>
                      <marker id="siris-arrow-m" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 0.5 L 5.5 3 L 0 5.5 z" fill="currentColor" />
                      </marker>
                    </defs>

                    <rect class="siris-boundary" x="14" y="84" width="312" height="290" fill="none" stroke-dasharray="4 4" />
                    <text class="siris-lbl siris-lbl--xs" x="24" y="98">scoped to user token</text>

                    <text class="siris-step" x="24" y="26">01</text>
                    <g class="siris-comp" data-comp="entry">
                      <text class="siris-lbl siris-lbl--main" x="48" y="28">Query + Entra ID Token</text>
                      <text class="siris-lbl siris-lbl--sub" x="48" y="42">User.Delegated scope</text>
                      <line class="siris-underline" x1="48" y1="32" x2="210" y2="32" />
                    </g>

                    <g class="siris-edge" data-for="entry router">
                      <path class="siris-conn" d="M 170 48 L 170 112" marker-end="url(#siris-arrow-m)" />
                      <line class="siris-tick" x1="167" y1="84" x2="173" y2="84" />
                      <text class="siris-edge-lbl" x="178" y="74">token + query</text>
                    </g>

                    <text class="siris-step" x="24" y="130">02</text>
                    <g class="siris-comp siris-comp--router" data-comp="router">
                      <path class="siris-bracket" d="M 76 122 L 76 116 L 84 116" />
                      <path class="siris-bracket" d="M 256 116 L 264 116 L 264 122" />
                      <path class="siris-bracket" d="M 76 154 L 76 160 L 84 160" />
                      <path class="siris-bracket" d="M 256 160 L 264 160 L 264 154" />
                      <text class="siris-lbl siris-lbl--main" x="170" y="135" text-anchor="middle">ARB Intent Router</text>
                      <text class="siris-lbl siris-lbl--sub" x="170" y="150" text-anchor="middle">classification only, 0 sources</text>
                    </g>

                    <g class="siris-edge" data-for="router lane1 lane2 lane3">
                      <path class="siris-conn" d="M 170 162 L 170 198" marker-end="url(#siris-arrow-m)" />
                      <text class="siris-edge-lbl" x="178" y="184">intent label</text>
                    </g>

                    <text class="siris-step" x="24" y="214">03</text>
                    <g class="siris-comp" data-comp="lane1"><text class="siris-lbl siris-lbl--main" x="52" y="216">Standards / Principles</text><line class="siris-underline" x1="52" y1="220" x2="188" y2="220" /></g>
                    <g class="siris-comp" data-comp="lane2"><text class="siris-lbl siris-lbl--main" x="52" y="238">Exceptions / PtBs</text><line class="siris-underline" x1="52" y1="242" x2="162" y2="242" /></g>
                    <g class="siris-comp" data-comp="lane3"><text class="siris-lbl siris-lbl--main" x="52" y="260">Roadmaps / PPDs</text><line class="siris-underline" x1="52" y1="264" x2="156" y2="264" /></g>

                    <g class="siris-edge" data-for="lane1 lane2 lane3 indexes">
                      <path class="siris-conn" d="M 170 268 L 170 302" marker-end="url(#siris-arrow-m)" />
                      <text class="siris-edge-lbl" x="178" y="290">scoped retrieval</text>
                    </g>

                    <text class="siris-step" x="24" y="320">04</text>
                    <g class="siris-comp" data-comp="indexes">
                      <rect class="siris-slot" x="52" y="310" width="14" height="14" /><text class="siris-idx-lbl" x="72" y="321">idx 1</text>
                      <rect class="siris-slot" x="132" y="310" width="14" height="14" /><text class="siris-idx-lbl" x="152" y="321">idx 2</text>
                      <rect class="siris-slot" x="212" y="310" width="14" height="14" /><text class="siris-idx-lbl" x="232" y="321">idx 3</text>
                      <rect class="siris-slot" x="52" y="336" width="14" height="14" /><text class="siris-idx-lbl" x="72" y="347">idx 4</text>
                      <rect class="siris-slot" x="132" y="336" width="14" height="14" /><text class="siris-idx-lbl" x="152" y="347">idx 5</text>
                      <rect class="siris-slot" x="212" y="336" width="14" height="14" /><text class="siris-idx-lbl" x="232" y="347">idx 6</text>
                      <text class="siris-lbl siris-lbl--sub" x="52" y="364">6 Isolated SharePoint Indexes (per-user RBAC)</text>
                    </g>

                    <g class="siris-title-block">
                      <line class="siris-title-rule" x1="196" y1="392" x2="326" y2="392" />
                      <text class="siris-lbl siris-lbl--xs" x="326" y="406" text-anchor="end">SIRIS / system overview</text>
                      <text class="siris-lbl siris-lbl--sub" x="326" y="420" text-anchor="end">illustrative, simplified</text>
                    </g>
                  </svg>

                  <span class="sr-only">Architecture components: 01 Query and Entra ID Token with User.Delegated scope outside the trust boundary; crossing the dashed user-token trust boundary into 02 ARB Intent Router (classification only, zero knowledge sources); 03 three intent lanes (Standards/Principles, Exceptions/PtBs, Roadmaps/PPDs); 04 six isolated SharePoint indexes (idx 1 through idx 6) enforced with per-user RBAC.</span>
                </div>
              </div>
            </a>

            <a href="stackscope.html" class="editorial-project-row" aria-label="StackScope: C0 Bytecode Virtual Machine & Visualizer case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-stackscope" data-layer="3" data-section="compute" data-date="2024"></span>
                <h3 class="editorial-project-title">StackScope: C0 Bytecode Virtual Machine &amp; Visualizer</h3>
                <p class="editorial-project-outcome">ANSI C99 virtual machine executing C0 bytecode across 45 opcodes with 96% core coverage and interactive step-debugging.</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/stackscope_visualizer.png" alt="StackScope C0 bytecode VM debugger showing disassembly, operand stack, and call stack" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>

            <a href="mindmesh.html" class="editorial-project-row" aria-label="MindMesh: EEG Emotion Decoding Pipeline case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-mindmesh" data-layer="2" data-section="compute" data-date="2024"></span>
                <h3 class="editorial-project-title">MindMesh: EEG Emotion Decoding Pipeline</h3>
                <p class="editorial-project-outcome">End-to-end machine learning pipeline decoding 27 fine-grained emotions from EEG signals across 88 subjects and 11,000+ trials at 30.83% Top-1 (8x chance).</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/mindmesh_manifold.webp" alt="MindMesh high-dimensional EEG manifold geometry visualization" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>

            <a href="lumina.html" class="editorial-project-row" aria-label="Lumina: Real-Time Presentation Coaching HUD case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-lumina" data-layer="4" data-section="compute" data-date="2024"></span>
                <h3 class="editorial-project-title">Lumina: Real-Time Presentation Coaching HUD</h3>
                <p class="editorial-project-outcome">Real-time computer vision pipeline tracking 468 3D facial landmarks and 33 skeletal points at 30 FPS with sub-15ms latency for presenter feedback.</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/lumina_preview.webp" alt="Lumina facial landmark mesh and presenter coaching HUD interface" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>
          </div>
        </section>"""

    # 3. Compact Experience List (Org first, reverse-chronological by start date, 1-line desc)
    compact_exp_html = """        <section id="experience" class="section-wrap" data-section="experience">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="exp-crossbar" data-layer="1" data-section="executive"></span>Experience</h2>
            <p class="section-desc">Enterprise software engineering and academic machine learning research appointments.</p>
          </div>

          <div class="compact-exp-list">
            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="exp-hermes" data-layer="1" data-section="executive" data-date="May 2026 – Aug 2026"></span>Federated Hermes, Pittsburgh, PA</div>
                <div class="compact-exp-dates">May 2026 – Aug 2026</div>
              </div>
              <div class="compact-exp-role-sub">Software Developer Intern, Enterprise Architecture</div>
              <p class="compact-exp-line">Built SIRIS, a production multi-agent RAG assistant with identity-scoped retrieval and zero net-new permissions.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head">IDiA Lab, Precision Medicine (PI: Dr. Pallavi Tiwari), Madison, WI</div>
                <div class="compact-exp-dates">Jan 2026 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Undergraduate ML Researcher</div>
              <p class="compact-exp-line">Developing deep-learning MRI stroke-lesion segmentation pipelines benchmarking nnU-Net v2, SwinUNETR, and SAM on CHTC.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="exp-wiscurds" data-layer="2" data-section="compute" data-date="Jan 2026 – Present"></span>WISCURDS (Advisor: Dr. Adam Ross Nelson), Madison, WI</div>
                <div class="compact-exp-dates">Jan 2026 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Chief Data Manager &amp; Principal Architect</div>
              <p class="compact-exp-line">Architected automated cleansing, NaN audit, and inventory pipelines across 133,000+ survey data cells.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="exp-aepo" data-layer="2" data-section="executive" data-date="Sep 2025 – Present"></span>AEPO Lab, Waisman Center (PI: Dr. Bobby Gibbs), Madison, WI</div>
                <div class="compact-exp-dates">Sep 2025 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Undergraduate ML Researcher</div>
              <p class="compact-exp-line">Built an asyncio dual-pipeline speech-masking engine in BubbleMixer raising synthesis throughput 8x to 12 files/s.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head">Farm 2 Facts (Advisor: Dr. Morales), Madison, WI</div>
                <div class="compact-exp-dates">Sep 2024 – May 2025</div>
              </div>
              <div class="compact-exp-role-sub">Research Software Engineer</div>
              <p class="compact-exp-line">Developed Rails backend infrastructure and Wisconsin Mesonet REST APIs for 100+ specialty crop farmers across 5 states.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head">Federated Hermes, Pittsburgh, PA</div>
                <div class="compact-exp-dates">May 2023 – Aug 2025</div>
              </div>
              <div class="compact-exp-role-sub">Shadow Software Developer</div>
              <p class="compact-exp-line">Built Python FX carry-trade simulators and LSTM equity-forecasting prototypes in TensorFlow/Keras.</p>
            </div>
          </div>

          <div class="full-exp-link-row">
            <a href="experience.html" class="full-exp-link">Full experience</a>
          </div>
        </section>"""

    # 4. Education + Leadership
    education_html = """        <section id="education" class="section-wrap" data-section="education">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="edu-crossbar" data-layer="2" data-section="associative"></span>Education</h2>
          </div>

          <div class="compact-exp-list">
            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="edu-uw" data-layer="2" data-section="associative" data-date="Aug 2025 – May 2028"></span>University of Wisconsin–Madison</div>
                <div class="compact-exp-dates">Aug 2025 – May 2028</div>
              </div>
              <div class="compact-exp-role-sub">B.S. Computer Science, B.S. Statistics, Madison, WI</div>
              <p class="compact-exp-line" style="margin-top: 0.35rem;"><strong>Minors/Certificates:</strong> Mathematics, Data Science</p>
              <p class="compact-exp-line" style="margin-top: 0.25rem;"><strong>Relevant Coursework:</strong> Data Structures &amp; Algorithms, Intro to Artificial Intelligence, Data Management for Data Science, Data Science Modeling I &amp; II, Theory of Probability, Discrete Mathematics, Multivariable Calculus &amp; Linear Algebra, R for Statistics I &amp; II, Computer Architecture &amp; Computer Engineering, CMU 15-122, CMU 15-112.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="edu-cmu" data-layer="2" data-section="associative" data-date="May 2024 – Aug 2024"></span>Carnegie Mellon University</div>
                <div class="compact-exp-dates">May 2024 – Aug 2024</div>
              </div>
              <div class="compact-exp-role-sub">School of Computer Science Pre-College Program (non-degree), Pittsburgh, PA</div>
              <p class="compact-exp-line" style="margin-top: 0.35rem;">15-122: Principles of Imperative Computation, covering contracts, data structures, and algorithm analysis in C0 and C.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="edu-sf" data-layer="2" data-section="associative" data-date="2021 – 2025"></span>South Fayette Township High School</div>
                <div class="compact-exp-dates">2021 – 2025</div>
              </div>
              <div class="compact-exp-role-sub">High School Diploma</div>
            </div>
          </div>
        </section>

        <section id="leadership" class="section-wrap" data-section="education">
          <div class="section-header">
            <h2 class="section-title">Leadership</h2>
          </div>
          <div class="compact-exp-list">
            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="proj-eaglescout" data-layer="4" data-section="associative" data-date="May 2020 – Feb 2025"></span>Boy Scouts of America — Eagle Scout</div>
                <div class="compact-exp-dates">May 2020 – Feb 2025</div>
              </div>
              <p class="compact-exp-line" style="margin-top: 0.35rem;">Led 11-person team across 165 hours constructing 10 wildlife rehabilitation shelters for the Humane Animal Rescue of Pittsburgh. <a href="eagle.html">Read project case study</a></p>
            </div>
          </div>
        </section>"""

    # 5. Skills Section (Zero kickers, plain grouped lists + simple cert list)
    skills_html = """        <!-- ================================================================
             SECTION: TECHNICAL SKILLS & CERTIFICATIONS
             ================================================================ -->
        <section id="skills" class="section-wrap" data-section="skills">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="skills-crossbar" data-layer="4" data-section="skills"></span>Technical Skills &amp; Certifications</h2>
          </div>

          <div class="skills-simple-container">
            <!-- Left: Plain Grouped Skills from Resume -->
            <div class="skills-plain-col">
              <h3 class="skills-col-title">Technical Skills</h3>
              
              <div class="skills-plain-group">
                <span class="skills-group-label">Languages:</span>
                <span class="skills-group-items">Python, Java, C/C++, SQL, NoSQL, JavaScript/TypeScript, R, Ruby, HTML/CSS</span>
              </div>

              <div class="skills-plain-group">
                <span class="skills-group-label">Frameworks &amp; Libraries:</span>
                <span class="skills-group-items">TensorFlow, Keras, PyTorch, Scikit-learn, Pandas, NumPy, OpenCV, MediaPipe, React, Node.js</span>
              </div>

              <div class="skills-plain-group">
                <span class="skills-group-label">Cloud &amp; Data:</span>
                <span class="skills-group-items">Azure, Azure OpenAI, Databricks, Power BI, Power Automate, MongoDB, MySQL</span>
              </div>

              <div class="skills-plain-group">
                <span class="skills-group-label">Dev Tools:</span>
                <span class="skills-group-items">Git, GitHub Actions, pytest, REST APIs, Microsoft Graph API, Copilot Studio</span>
              </div>
            </div>

            <!-- Right: Certifications Short List -->
            <div class="certs-plain-col">
              <h3 class="skills-col-title">Licenses &amp; Certifications</h3>
              <ul class="certs-simple-list">
                <li class="cert-simple-item">
                  <span class="cert-name">GCP – Social and Behavioral Research Best Practices for Clinical Research</span>
                  <span class="cert-meta">CITI Program, Sep 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">AI Literacy</span>
                  <span class="cert-meta">IBM, Feb 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">Digital Transformation with Google Cloud</span>
                  <span class="cert-meta">Google, Feb 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">Cybersecurity Fundamentals</span>
                  <span class="cert-meta">IBM, Feb 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">Enterprise Design Thinking Practitioner</span>
                  <span class="cert-meta">IBM, Feb 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">UW Internet/Records-Based Research Certificate</span>
                  <span class="cert-meta">CITI Program, Jan 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">UW Human Subjects Protections Research Certificate</span>
                  <span class="cert-meta">CITI Program, Jan 2026</span>
                </li>
              </ul>
            </div>
          </div>
        </section>"""

    # 6. Writing Teaser (Plain list of top 3 entries, zero cards, zero kickers)
    writing_teaser_html = """<!-- ================================================================
             SECTION: WRITING TEASER (MATCHING WRITING HUB ROW COMPONENT)
             ================================================================ -->
        <section id="writing" class="section-wrap" data-section="writing">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="writing-crossbar" data-layer="5" data-section="limbic"></span>The Languages That Don't Compile</h2>
            <p class="section-desc">Not everything worth reading compiles. A running journal of what's stuck with me over the years, and why it still matters when everything else is a scroll.</p>
          </div>

          <div class="writing-stream">
          <article class="writing-row">
            <div class="writing-col-meta" style="white-space: nowrap;">
              <span>01</span>
              <span>, </span>
              <span>May 2025</span>
              <span>, </span>
              <span>9.5/10</span>
            </div>

            <div class="writing-col-title">
              <h2 class="writing-book-title">Frankenstein</h2>
              <div class="writing-book-author">by Mary Shelley</div>
              <p class="writing-verdict">&ldquo;Similar ambitions can diverge at the precipice of ethical awareness, distinguishing pursuits led by compassionate moderation from those corrupted by destructive isolation.&rdquo;</p>
              <div class="writing-verdict-author">&mdash; me, May 2025</div>
            </div>

            <div class="writing-col-content">
              <div class="writing-passage">
                The Enlightenment's rationalist exaltation of scientific triumphalism, characterized by a rampant objectification of nature and a pathological rejection of the metaphysical, imposed a dogmatic intellectual hegemony that systematically alienated the profound depths of human vulnerability. Shelley employs the foils of Victor Frankenstein and Henry Clerval to highlight the dichotomy between an unrestrained ambition, one that undermines humanity, and an ethically rooted pursuit, one that harmonizes with it.
              </div>
              <a href="writing/frankenstein/" class="writing-read-link">Read reflection</a>
            </div>
          </article>
          <article class="writing-row">
            <div class="writing-col-meta" style="white-space: nowrap;">
              <span>02</span>
              <span>, </span>
              <span>Feb 2024</span>
              <span>, </span>
              <span>9.5/10</span>
            </div>

            <div class="writing-col-title">
              <h2 class="writing-book-title">Advice to Youth</h2>
              <div class="writing-book-author">by Mark Twain</div>
              <p class="writing-verdict">&ldquo;The unquestioning, naive acceptance of advice from authority figures promotes conformity over genuine individual growth, impeding the creation of a unique perspective paramount for adaptation and innovation.&rdquo;</p>
              <div class="writing-verdict-author">&mdash; me, Feb 2024</div>
            </div>

            <div class="writing-col-content">
              <div class="writing-passage">
                In his celebrated 1882 satirical address, Mark Twain dismantles the pious didacticism of Victorian parenting and moral instruction. Addressing a young audience, Twain subverts conventional moral cliches with blistering wit, urging young people to think independently rather than inherit prefabricated opinions. Genuine character and lasting intellectual growth stem not from copying authority, but from developing the courage to think for oneself.
              </div>
              <a href="writing/mark-twain-advice-to-youth/" class="writing-read-link">Read reflection</a>
            </div>
          </article>
          <article class="writing-row">
            <div class="writing-col-meta" style="white-space: nowrap;">
              <span>03</span>
              <span>, </span>
              <span>Dec 2023</span>
              <span>, </span>
              <span>9.5/10</span>
            </div>

            <div class="writing-col-title">
              <h2 class="writing-book-title">Self-Reliance &amp; Nature</h2>
              <div class="writing-book-author">by Ralph Waldo Emerson</div>
              <p class="writing-verdict">&ldquo;Most of the problems we encounter are not caused by external forces, but derived from our own self-doubt; we cast shadows over our talents, hampering our drive toward success.&rdquo;</p>
              <div class="writing-verdict-author">&mdash; me, Dec 2023</div>
            </div>

            <div class="writing-col-content">
              <div class="writing-passage">
                Ralph Waldo Emerson's foundational essays champion the transcendentalist philosophy of radical individualism, intellectual self-reliance, and deep spiritual attunement with nature, urging humanity to reject social conformity, dogma, and materialistic distraction. His aphorism that most shadows are caused by standing in one's own sunshine contends that obstacles stem primarily from internal self-doubt rather than circumstance.
              </div>
              <a href="writing/emerson-nature/" class="writing-read-link">Read reflection</a>
            </div>
          </article>
          </div>

          <div class="all-reflections-row" style="margin-top: var(--space-8);">
            <a href="writing.html" class="all-reflections-link">All reflections (19)</a>
          </div>
        </section>"""

    # 7. Contact Section (Compact footer-style block with copy button)
    contact_html = """        <section id="contact" class="section-wrap contact-compact" data-section="contact">
          <div class="section-header">
            <h2 class="section-title">Contact</h2>
          </div>
          <div class="editorial-contact-block">
            <div class="contact-primary-row">
              <a href="mailto:kithany@wisc.edu" class="contact-email-primary">kithany@wisc.edu</a>
              <button type="button" class="header-btn" id="copy-email-btn">Copy</button>
            </div>
            <div class="contact-secondary-row">
              <a href="https://github.com/dhruvkithany" target="_blank" rel="noopener noreferrer">GitHub</a>
              <span class="meta-sep" aria-hidden="true"></span>
              <a href="https://linkedin.com/in/dhruvkithany" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <span class="meta-sep" aria-hidden="true"></span>
              <a href="experience.html">Experience</a>
            </div>
          </div>
        </section>"""

    # Assemble full index.html
    index_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dhruv Kithany | Systems &amp; Machine Learning Engineering</title>
  <meta name="description" content="Dhruv Kithany is an Undergraduate Researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and machine learning architectures.">
  <link rel="canonical" href="https://dhruvkithany.github.io/">
  <meta name="google-site-verification" content="XK1Ypde_E5ZogSsab9QMcDoPSKI1UI7Negfcgg0lu3Y">

  <!-- Structured Data: Google Schema.org Person Graph -->
  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Dhruv Kithany",
    "url": "https://dhruvkithany.github.io/",
    "sameAs": [
      "https://www.linkedin.com/in/dhruvkithany",
      "https://github.com/dhruvkithany"
    ],
    "jobTitle": "Undergraduate Researcher & Machine Learning Engineer",
    "worksFor": {{
      "@type": "Organization",
      "name": "University of Wisconsin-Madison",
      "url": "https://www.wisc.edu"
    }},
    "alumniOf": {{
      "@type": "Organization",
      "name": "University of Wisconsin-Madison"
    }},
    "knowsAbout": [
      "Machine Learning",
      "Multi-Agent Systems",
      "Retrieval-Augmented Generation",
      "Neural Signal Processing",
      "Low-Level Systems",
      "C/C++",
      "Python"
    ]
  }}
  </script>

  <!-- Open Graph / Twitter -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="Dhruv Kithany | Systems &amp; Machine Learning Engineering">
  <meta property="og:description" content="Dhruv Kithany is an Undergraduate Researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and machine learning architectures.">
  <meta property="og:url" content="https://dhruvkithany.github.io/">
  <meta property="og:image" content="https://dhruvkithany.github.io/assets/images/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Dhruv Kithany | Systems &amp; Machine Learning Engineering">
  <meta name="twitter:description" content="Dhruv Kithany is an Undergraduate Researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and machine learning architectures.">
  <meta name="twitter:image" content="https://dhruvkithany.github.io/assets/images/og-image.png">

  <!-- Typography & Assets -->
{shared_components.get_shared_head_assets()}
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2246%22 fill=%22%23070709%22 stroke=%22%23F4F3EF%22 stroke-width=%228%22/><text y=%2258%22 x=%2250%22 text-anchor=%22middle%22 font-family=%22monospace%22 font-weight=%22700%22 font-size=%2246%22 fill=%22%23F4F3EF%22>D</text></svg>">
</head>
<body class="theme-dark">
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <!-- Fixed Interactive Neural Spine Canvas -->
  <canvas id="neural-canvas" class="neural-spine-canvas" aria-hidden="true"></canvas>

{SHARED_HEADER}

  <div class="site-wrapper">
    <div class="open-layout">
      <!-- Left 16% Cerebral Spine Flow Lane on Desktop -->
      <aside class="neural-trunk-lane" aria-hidden="true"></aside>

      <!-- Attention Arcs Scroll Map -->
      <nav aria-label="Section attention map" id="section-readout" class="attention-hud">
        <div class="attn-stage">
          <svg class="attn-svg" viewBox="0 0 182 134" width="182" height="134">
            <text x="4" y="12" class="attn-scroll-label" aria-hidden="true">scroll</text>
            <line x1="20" y1="20" x2="20" y2="120" class="attn-rail" aria-hidden="true" />
            <g class="attn-arcs" aria-hidden="true">
              <path class="attn-arc" data-idx="0" d="" />
              <path class="attn-arc" data-idx="1" d="" />
              <path class="attn-arc" data-idx="2" d="" />
              <path class="attn-arc" data-idx="3" d="" />
              <path class="attn-arc" data-idx="4" d="" />
              <path class="attn-flow" data-idx="0" d="" />
              <path class="attn-flow" data-idx="1" d="" />
              <path class="attn-flow" data-idx="2" d="" />
              <path class="attn-flow" data-idx="3" d="" />
              <path class="attn-flow" data-idx="4" d="" />
            </g>
            <line class="attn-boundary-link" id="attn-boundary-link" x1="170" y1="26" x2="170" y2="48" stroke-dasharray="2 3" aria-hidden="true" style="display:none;" />
            <g class="attn-end-dots" aria-hidden="true">
              <circle class="attn-end-dot" data-idx="0" cx="170" cy="26" r="1.5" />
              <circle class="attn-end-dot" data-idx="1" cx="170" cy="48" r="1.5" />
              <circle class="attn-end-dot" data-idx="2" cx="170" cy="70" r="1.5" />
              <circle class="attn-end-dot" data-idx="3" cx="170" cy="92" r="1.5" />
              <circle class="attn-end-dot" data-idx="4" cx="170" cy="114" r="1.5" />
            </g>
            <g class="attn-hist" id="attn-hist" aria-hidden="true">
              <line class="attn-hist-bar" data-idx="0" x1="164" y1="26" x2="164" y2="26" />
              <line class="attn-hist-bar" data-idx="1" x1="164" y1="48" x2="164" y2="48" />
              <line class="attn-hist-bar" data-idx="2" x1="164" y1="70" x2="164" y2="70" />
              <line class="attn-hist-bar" data-idx="3" x1="164" y1="92" x2="164" y2="92" />
              <line class="attn-hist-bar" data-idx="4" x1="164" y1="114" x2="164" y2="114" />
              <line class="attn-hist-true" data-idx="0" x1="162" y1="26" x2="166" y2="26" />
              <line class="attn-hist-true" data-idx="1" x1="162" y1="48" x2="166" y2="48" />
              <line class="attn-hist-true" data-idx="2" x1="162" y1="70" x2="166" y2="70" />
              <line class="attn-hist-true" data-idx="3" x1="162" y1="92" x2="166" y2="92" />
              <line class="attn-hist-true" data-idx="4" x1="162" y1="114" x2="166" y2="114" />
            </g>
            <circle class="attn-shot-trail" id="attn-shot-trail" cx="20" cy="26" r="1.2" aria-hidden="true" style="display:none;" />
            <circle class="attn-shot-dot" id="attn-shot-dot" cx="20" cy="26" r="2" aria-hidden="true" style="display:none;" />
            <g class="attn-dot-group" id="attn-scroll-dot" tabindex="0" role="slider" aria-label="Scroll position scrubber" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <circle class="attn-dot-hit" cx="20" cy="26" r="12" fill="transparent" />
              <circle class="attn-query-dot" id="attn-query-dot" cx="20" cy="26" r="2.5" />
            </g>
          </svg>
          <div class="attn-tokens" role="list">
            <a href="#work" class="attn-token" data-section="work" role="listitem" aria-label="Jump to Work section"><span class="attn-name">work</span><span class="attn-p">0.00</span></a>
            <a href="#experience" class="attn-token" data-section="experience" role="listitem" aria-label="Jump to Experience section"><span class="attn-name">exp</span><span class="attn-p">0.00</span></a>
            <a href="#education" class="attn-token" data-section="education" role="listitem" aria-label="Jump to Education section"><span class="attn-name">edu</span><span class="attn-p">0.00</span></a>
            <a href="#writing" class="attn-token" data-section="writing" role="listitem" aria-label="Jump to Writing section"><span class="attn-name">writing</span><span class="attn-p">0.00</span></a>
            <a href="#contact" class="attn-token" data-section="contact" role="listitem" aria-label="Jump to Contact section"><span class="attn-name">contact</span><span class="attn-p">0.00</span></a>
          </div>
        </div>
        <div class="attn-controls">
          <div class="attn-dial-row">
            <span class="attn-temp" id="attn-temp" tabindex="0" role="slider" aria-label="Softmax temperature dial" aria-valuemin="0.05" aria-valuemax="3.0" aria-valuenow="0.35">T=0.35</span>
            <span class="attn-regime" id="attn-regime"></span>
            <span class="attn-manual-mark" id="attn-manual-mark" hidden>manual</span>
          </div>
          <div class="attn-sample-row">
            <button type="button" class="attn-sample-btn" id="attn-sample-btn" aria-label="Sample a section from the current softmax distribution">sample</button>
            <span class="attn-hist-cap" id="attn-hist-cap" hidden>empirical vs p</span>
          </div>
          <div class="attn-hint" id="attn-hint" hidden>drag the dot. pluck the arcs. turn T.</div>
        </div>
        <span class="sr-only" id="attn-live-region" aria-live="polite"></span>
      </nav>

      <!-- Right 84% Editorial Canvas -->
      <main id="main-content" class="editorial-canvas">

        <!-- ================================================================
             HERO SECTION: "I build multi-agent systems and ML pipelines."
             ================================================================ -->
        <section id="hero" class="hero-section">
          <div class="neural-anchor" data-node-id="hero-anchor" data-layer="0" data-section="global"></div>
          
          <h1 class="hero-headline" id="hero-headline">I build multi-agent systems and ML pipelines.</h1>

          <p class="hero-bio" id="hero-summary">Undergraduate researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and low-level runtime engines.</p>

          <div class="hero-cta-group" id="hero-cta-group">
            <a href="siris.html" class="hero-btn hero-btn-primary" id="hero-siris-btn">Read the SIRIS case study</a>
            <a href="experience.html" class="hero-btn hero-btn-secondary" id="hero-resume-btn">Experience</a>
          </div>

          <div class="stat-strip" id="hero-stat-strip">
            <div class="stat-item"><span class="stat-val">165+</span> <span class="stat-lbl">eval cases</span></div>
            <span class="stat-sep" aria-hidden="true"></span>
            <div class="stat-item"><span class="stat-val">6</span> <span class="stat-lbl">specialist agents</span></div>
            <span class="stat-sep" aria-hidden="true"></span>
            <div class="stat-item"><span class="stat-val">20/20</span> <span class="stat-lbl">compliance verified</span></div>
            <span class="stat-sep" aria-hidden="true"></span>
            <div class="stat-item"><span class="stat-val">~525</span> <span class="stat-lbl">MIPS throughput</span></div>
          </div>

          <p class="hero-now" id="hero-now-line">Now: ML research at AEPO Lab (cochlear implants), IDiA Lab (stroke MRI), and WISCURDS (LLM proxies).</p>
        </section>

{selected_work_html}

{compact_exp_html}

{education_html}

{skills_html}

{writing_teaser_html}

{contact_html}

      </main>
    </div>
  </div>

{SHARED_MODAL}

{SHARED_FOOTER}

  <script src="assets/js/hero.js"></script>
  <script src="assets/js/main.js"></script>
</body>
</html>"""

    with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(index_html)
    print("Generated clean index.html with editorial rows!")

def build_experience_page():
    print("Building experience.html...")
    with open(os.path.join(ROOT, 'tests', 'extracted_experience.html'), 'r', encoding='utf-8') as f:
        exp_inner_content = f.read()

    exp_page_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Experience &amp; Research Appointments, Dhruv Kithany</title>
  <meta name="description" content="Professional enterprise software engineering and academic machine learning research appointments by Dhruv Kithany.">
  <link rel="canonical" href="https://dhruvkithany.github.io/experience.html">

  <!-- Structured Data: Google Schema.org Person Graph -->
  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Dhruv Kithany",
    "url": "https://dhruvkithany.github.io/",
    "sameAs": [
      "https://www.linkedin.com/in/dhruvkithany",
      "https://github.com/dhruvkithany"
    ],
    "jobTitle": "Undergraduate Researcher & Machine Learning Engineer",
    "worksFor": {{
      "@type": "Organization",
      "name": "University of Wisconsin-Madison",
      "url": "https://www.wisc.edu"
    }}
  }}
  </script>

  <meta property="og:type" content="website">
  <meta property="og:title" content="Experience &amp; Research Appointments, Dhruv Kithany">
  <meta property="og:description" content="Professional enterprise software engineering and academic machine learning research appointments by Dhruv Kithany.">
  <meta property="og:url" content="https://dhruvkithany.github.io/experience.html">
  <meta property="og:image" content="https://dhruvkithany.github.io/assets/images/og-experience.png">
  <meta name="twitter:image" content="https://dhruvkithany.github.io/assets/images/og-experience.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Experience &amp; Research Appointments, Dhruv Kithany">
  <meta name="twitter:description" content="Professional enterprise software engineering and academic machine learning research appointments by Dhruv Kithany.">

{shared_components.get_shared_head_assets()}
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2246%22 fill=%22%23070709%22 stroke=%22%23F4F3EF%22 stroke-width=%228%22/><text y=%2258%22 x=%2250%22 text-anchor=%22middle%22 font-family=%22monospace%22 font-weight=%22700%22 font-size=%2246%22 fill=%22%23F4F3EF%22>D</text></svg>">
</head>
<body class="theme-dark">
  <a href="#main-content" class="skip-link">Skip to main content</a>

{SHARED_HEADER}

  <main id="main-content" class="experience-page-wrap">
    <header class="experience-page-header">
      <h1 class="experience-page-title">Experience &amp; Research</h1>
      <p class="experience-page-desc">Complete technical breakdowns, quantitative telemetry, and architectural schematics across enterprise roles and machine learning research labs.</p>
      <div class="experience-page-meta-bar">
        <span>Federated Hermes</span>
        <span class="sep">,</span>
        <span>AEPO Lab (Waisman Center)</span>
        <span class="sep">,</span>
        <span>IDiA Lab (Precision Medicine)</span>
        <span class="sep">,</span>
        <span>Farm 2 Facts</span>
        <span class="sep">,</span>
        <span>WISCURDS</span>
      </div>
    </header>

    <div class="experience-stream" id="experience">
{exp_inner_content}
    </div>
  </main>

{SHARED_MODAL}

{SHARED_FOOTER}

  <script src="assets/js/main.js"></script>
</body>
</html>"""

    with open(os.path.join(ROOT, 'experience.html'), 'w', encoding='utf-8') as f:
        f.write(exp_page_html)
    print("Generated clean experience.html!")

def update_project_pages():
    print("Updating project pages (siris, stackscope, mindmesh, lumina, eagle)...")
    # Project pages update
    for page_name in ['siris', 'stackscope', 'mindmesh', 'lumina', 'eagle']:
        fpath = os.path.join(ROOT, f'{page_name}.html')
        if not os.path.exists(fpath): continue
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()

        content = re.sub(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\s*<link rel="preconnect" href="https://fonts\.gstatic\.com" crossorigin>\s*<link href="https://fonts\.googleapis\.com/css2\?[^"]*" rel="stylesheet">\s*', '', content)
        if 'hack-regular.woff2' not in content:
            content = re.sub(r'<link rel="stylesheet" href="assets/css/style\.css[^"]*">', shared_components.get_shared_head_assets(), content, count=1)
        else:
            content = re.sub(r'<link rel="stylesheet" href="assets/css/style\.css[^"]*">', '<link rel="stylesheet" href="assets/css/style.css?v=11.0">', content, count=1)
        content = re.sub(r'<header class="site-header"[^>]*>.*?</header>', SHARED_HEADER, content, count=1, flags=re.DOTALL)
        content = re.sub(r'<footer class="site-footer"[^>]*>.*?</footer>', SHARED_FOOTER, content, count=1, flags=re.DOTALL)
        if 'id="global-index-modal"' not in content:
            content = content.replace(SHARED_FOOTER, SHARED_MODAL + '\n\n' + SHARED_FOOTER)

        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {page_name}.html!")

def update_writing_hub():
    print("Updating writing.html header and modal...")
    writing_path = os.path.join(ROOT, 'writing.html')
    if os.path.exists(writing_path):
        with open(writing_path, 'r', encoding='utf-8') as f:
            w_content = f.read()
        w_content = re.sub(r'<header[^>]*>.*?</header>', SHARED_HEADER, w_content, count=1, flags=re.DOTALL)
        w_content = re.sub(r'<footer[^>]*>.*?</footer>', SHARED_FOOTER, w_content, count=1, flags=re.DOTALL)
        if 'id="global-index-modal"' not in w_content:
            w_content = w_content.replace(SHARED_FOOTER, SHARED_MODAL + '\n\n' + SHARED_FOOTER)
        if 'assets/js/main.js' not in w_content:
            w_content = w_content.replace('</body>', '  <script src="assets/js/main.js"></script>\n</body>')
        with open(writing_path, 'w', encoding='utf-8') as f:
            f.write(w_content)
        print("Updated writing.html!")

if __name__ == '__main__':
    build_home()
    build_experience_page()
    update_project_pages()
    update_writing_hub()
    print("All pages successfully built by build_site.py!")
