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
                  <svg class="siris-svg siris-svg--desktop" viewBox="0 0 520 280" width="520" height="280" role="img" aria-label="SIRIS architecture: Query and Entra ID token cross the user-scoped trust boundary into the Intent Router, fanning out to six specialists (Standards, Principles, Exceptions, PtBs, Roadmaps, PPDs), each connected one-to-one to its own data source.">
                    <defs>
                      <marker id="siris-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 0.5 L 5.5 3 L 0 5.5 z" fill="currentColor" />
                      </marker>
                    </defs>

                    <!-- Trust Boundary (broken top border around user-scoped legend) -->
                    <path class="siris-boundary" d="M 146 16 L 138 16 L 138 272 L 512 272 L 512 16 L 234 16" fill="none" stroke-dasharray="4 4" />
                    <text class="siris-lbl siris-lbl--hdr" x="152" y="20">user-scoped</text>

                    <!-- Column Headers -->
                    <text class="siris-lbl siris-lbl--hdr" x="320" y="40">specialists</text>
                    <text class="siris-lbl siris-lbl--hdr" x="426" y="40">data sources</text>

                    <!-- Col 1: Entry -->
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="8" y="160">Query + Entra ID</text>
                      <line class="siris-underline" x1="8" y1="165" x2="114" y2="165" />
                    </g>

                    <!-- Entry -> Router (with 3px boundary crossing tick) -->
                    <g class="siris-entry-arrow">
                      <path class="siris-conn" d="M 118 160 L 161 160" marker-end="url(#siris-arrow)" />
                      <line class="siris-tick" x1="138" y1="157" x2="138" y2="163" />
                    </g>

                    <!-- Col 2: Router (only gold element, L-brackets = text + 12px pad) -->
                    <g class="siris-node">
                      <path class="siris-bracket" d="M 166 152 L 166 144 L 174 144" />
                      <path class="siris-bracket" d="M 268 144 L 276 144 L 276 152" />
                      <path class="siris-bracket" d="M 166 168 L 166 176 L 174 176" />
                      <path class="siris-bracket" d="M 268 176 L 276 176 L 276 168" />
                      <text class="siris-lbl siris-lbl--node" x="221" y="164" text-anchor="middle">Intent Router</text>
                    </g>

                    <!-- Router -> 6 Specialists (vertical spine + 3px rounded branches) -->
                    <path class="siris-conn" d="M 280 160 L 296 160" />
                    <path class="siris-conn" d="M 296 160 L 296 63 Q 296 60 299 60 L 314 60" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 103 Q 296 100 299 100 L 314 100" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 143 Q 296 140 299 140 L 314 140" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 177 Q 296 180 299 180 L 314 180" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 217 Q 296 220 299 220 L 314 220" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 257 Q 296 260 299 260 L 314 260" marker-end="url(#siris-arrow)" />

                    <!-- Col 3 & Col 4: Six Specialists -> Six 12px Data Source Squares (1-to-1) -->
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="64">Standards</text>
                      <line class="siris-underline" x1="320" y1="68" x2="380" y2="68" />
                      <line class="siris-conn" x1="396" y1="60" x2="440" y2="60" />
                      <rect class="siris-slot" x="444" y="54" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="104">Principles</text>
                      <line class="siris-underline" x1="320" y1="108" x2="386" y2="108" />
                      <line class="siris-conn" x1="396" y1="100" x2="440" y2="100" />
                      <rect class="siris-slot" x="444" y="94" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="144">Exceptions</text>
                      <line class="siris-underline" x1="320" y1="148" x2="386" y2="148" />
                      <line class="siris-conn" x1="396" y1="140" x2="440" y2="140" />
                      <rect class="siris-slot" x="444" y="134" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="184">PtBs</text>
                      <line class="siris-underline" x1="320" y1="188" x2="348" y2="188" />
                      <line class="siris-conn" x1="396" y1="180" x2="440" y2="180" />
                      <rect class="siris-slot" x="444" y="174" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="224">Roadmaps</text>
                      <line class="siris-underline" x1="320" y1="228" x2="374" y2="228" />
                      <line class="siris-conn" x1="396" y1="220" x2="440" y2="220" />
                      <rect class="siris-slot" x="444" y="214" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="264">PPDs</text>
                      <line class="siris-underline" x1="320" y1="268" x2="348" y2="268" />
                      <line class="siris-conn" x1="396" y1="260" x2="440" y2="260" />
                      <rect class="siris-slot" x="444" y="254" width="12" height="12" />
                    </g>
                  </svg>

                  <!-- Mobile Vertical SVG (<768px) -->
                  <svg class="siris-svg siris-svg--mobile" viewBox="0 0 300 340" width="300" height="340" aria-hidden="true">
                    <defs>
                      <marker id="siris-arrow-m" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 0.5 L 5.5 3 L 0 5.5 z" fill="currentColor" />
                      </marker>
                    </defs>

                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="150" y="22" text-anchor="middle">Query + Entra ID</text>
                      <line class="siris-underline" x1="97" y1="27" x2="203" y2="27" />
                    </g>

                    <g class="siris-entry-arrow">
                      <path class="siris-conn" d="M 150 30 L 150 74" marker-end="url(#siris-arrow-m)" />
                      <line class="siris-tick" x1="147" y1="54" x2="153" y2="54" />
                    </g>

                    <path class="siris-boundary" d="M 24 54 L 16 54 L 16 330 L 284 330 L 284 54 L 106 54" fill="none" stroke-dasharray="4 4" />
                    <text class="siris-lbl siris-lbl--hdr" x="30" y="58">user-scoped</text>

                    <g class="siris-node">
                      <path class="siris-bracket" d="M 95 88 L 95 80 L 103 80" />
                      <path class="siris-bracket" d="M 197 80 L 205 80 L 205 88" />
                      <path class="siris-bracket" d="M 95 104 L 95 112 L 103 112" />
                      <path class="siris-bracket" d="M 197 112 L 205 112 L 205 104" />
                      <text class="siris-lbl siris-lbl--node" x="150" y="100" text-anchor="middle">Intent Router</text>
                    </g>

                    <text class="siris-lbl siris-lbl--hdr" x="76" y="138">specialists</text>
                    <text class="siris-lbl siris-lbl--hdr" x="198" y="138">data sources</text>

                    <path class="siris-conn" d="M 150 116 L 150 128 L 48 128 L 48 310" />
                    <path class="siris-conn" d="M 48 160 L 70 160" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 190 L 70 190" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 220 L 70 220" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 250 L 70 250" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 280 L 70 280" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 310 L 70 310" marker-end="url(#siris-arrow-m)" />

                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="164">Standards</text><line class="siris-conn" x1="158" y1="160" x2="210" y2="160" /><rect class="siris-slot" x="214" y="154" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="194">Principles</text><line class="siris-conn" x1="158" y1="190" x2="210" y2="190" /><rect class="siris-slot" x="214" y="184" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="224">Exceptions</text><line class="siris-conn" x1="158" y1="220" x2="210" y2="220" /><rect class="siris-slot" x="214" y="214" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="254">PtBs</text><line class="siris-conn" x1="158" y1="250" x2="210" y2="250" /><rect class="siris-slot" x="214" y="244" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="284">Roadmaps</text><line class="siris-conn" x1="158" y1="280" x2="210" y2="280" /><rect class="siris-slot" x="214" y="274" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="314">PPDs</text><line class="siris-conn" x1="158" y1="310" x2="210" y2="310" /><rect class="siris-slot" x="214" y="304" width="12" height="12" /></g>
                  </svg>

                  <span class="sr-only">SIRIS architecture: Query and Entra ID token sit outside the user-scoped trust boundary, crossing into the Intent Router which fans out to six specialists (Standards, Principles, Exceptions, PtBs, Roadmaps, PPDs), each connected one-to-one to its own data source.</span>
                </div>
              </div>
            </a>

            <a href="stackscope.html" class="editorial-project-row" aria-label="StackScope: C0 Bytecode Virtual Machine & Visualizer case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-stackscope" data-layer="3" data-section="compute" data-date="2026"></span>
                <h3 class="editorial-project-title">StackScope: C0 Bytecode Virtual Machine &amp; Visualizer</h3>
                <p class="editorial-project-outcome">Portable C11 virtual machine executing C0 bytecode across 55 opcodes (53 active + 2 stubs) with 90.5% core coverage on 48/48 tests (97.1% incl. bounds regressions) and interactive step-debugging.</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/stackscope_visualizer.png" alt="StackScope C0 bytecode VM debugger showing disassembly, operand stack, and call stack" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>

            <a href="mindmesh.html" class="editorial-project-row" aria-label="MindMesh: EEG Emotion Decoding Pipeline case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-mindmesh" data-layer="2" data-section="compute" data-date="2026"></span>
                <h3 class="editorial-project-title">MindMesh: EEG Emotion Decoding Pipeline</h3>
                <p class="editorial-project-outcome">End-to-end machine learning pipeline decoding 27 fine-grained emotions from EEG signals across 88 subjects and 11,235 EEG segments (2,331 recordings) at 31.58% Top-1 (8.5x chance, 5-fold GroupKFold).</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/mindmesh_manifold.webp" alt="MindMesh high-dimensional EEG manifold geometry visualization" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>
          </div>

          <div class="full-exp-link-row">
            <a href="projects.html" class="full-exp-link">All projects (8)</a>
          </div>
        </section>"""

    # 3. Compact Experience List (Org first, reverse-chronological by start date, 1-line desc)
    compact_exp_html = """        <section id="experience" class="section-wrap" data-section="experience">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="exp-crossbar" data-layer="1" data-section="executive"></span>Experience</h2>
            <p class="section-desc">Enterprise software engineering and academic machine learning research roles.</p>
          </div>

          <div class="compact-exp-list">
            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="exp-aepo" data-layer="2" data-section="executive" data-date="Sep 2026 – Present"></span>AEPO Lab, Waisman Center (PI: Dr. Bobby Gibbs), Madison, WI</div>
                <div class="compact-exp-dates">Sep 2026 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Undergraduate ML Researcher</div>
              <p class="compact-exp-line">Built an asyncio dual-pipeline speech-masking engine in BubbleMixer raising synthesis throughput 8x to 12 files/s.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head">IDiA Lab, Precision Medicine (PI: Dr. Pallavi Tiwari), Madison, WI</div>
                <div class="compact-exp-dates">Sep 2026 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Undergraduate ML Researcher</div>
              <p class="compact-exp-line">Developing deep-learning MRI stroke-lesion segmentation pipelines benchmarking nnU-Net v2, SwinUNETR, and SAM on CHTC.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="exp-wiscurds" data-layer="2" data-section="compute" data-date="Nov 2025 – Present"></span>WISCURDS (Advisor: Dr. Adam Ross Nelson), Madison, WI</div>
                <div class="compact-exp-dates">Nov 2025 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Chief Data Manager &amp; Principal Architect</div>
              <p class="compact-exp-line">Architected automated cleansing, NaN audit, and inventory pipelines across 133,000+ survey data cells.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head">Farm 2 Facts (Advisor: Dr. Morales), Madison, WI</div>
                <div class="compact-exp-dates">Jun 2026 – Oct 2026</div>
              </div>
              <div class="compact-exp-role-sub">Research Software Engineer</div>
              <p class="compact-exp-line">Developed Rails backend infrastructure and Wisconsin Mesonet REST APIs for 100+ specialty crop farmers across 5 states.</p>
            </div>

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
                <div class="compact-exp-org-head">Federated Hermes, Pittsburgh, PA</div>
                <div class="compact-exp-dates">May 2023 – Aug 2025</div>
              </div>
              <div class="compact-exp-role-sub">Shadow Software Developer</div>
              <p class="compact-exp-line">Built Python FX carry-trade simulators and LSTM equity-forecasting models in TensorFlow/Keras.</p>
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
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="edu-uw" data-layer="2" data-section="associative" data-date="Aug 2025 – Dec 2027"></span>University of Wisconsin–Madison</div>
                <div class="compact-exp-dates">Aug 2025 – Dec 2027</div>
              </div>
              <div class="compact-exp-role-sub">Triple B.S. in Computer Science, Statistics, and Mathematics (Programming &amp; Computing concentration), Madison, WI</div>
              <p class="compact-exp-line" style="margin-top: 0.25rem;"><strong>Relevant Coursework:</strong> Data Structures &amp; Algorithms, Intro to Artificial Intelligence, Data Management for Data Science, Data Science Modeling I &amp; II, Theory of Probability, Discrete Mathematics, Multivariable Calculus &amp; Linear Algebra, R for Statistics I (STAT 303), Computer Engineering (CS/ECE 252), CMU 15-122, CMU 15-112.</p>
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
                <span class="skills-group-items">Python, C (C99/C11), C++20, Rust, Java, JavaScript/TypeScript, SQL, R, Ruby</span>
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
  <meta name="description" content="Dhruv Kithany is a triple-major undergraduate studying Computer Science, Statistics, and Mathematics at UW–Madison (Expected Dec 2027).">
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
    "description": "Dhruv Kithany is a triple-major undergraduate studying Computer Science, Statistics, and Mathematics at UW–Madison (Expected Dec 2027).",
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
  <meta property="og:description" content="Dhruv Kithany is a triple-major undergraduate studying Computer Science, Statistics, and Mathematics at UW–Madison (Expected Dec 2027).">
  <meta property="og:url" content="https://dhruvkithany.github.io/">
  <meta property="og:image" content="https://dhruvkithany.github.io/assets/images/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Dhruv Kithany | Systems &amp; Machine Learning Engineering">
  <meta name="twitter:description" content="Dhruv Kithany is a triple-major undergraduate studying Computer Science, Statistics, and Mathematics at UW–Madison (Expected Dec 2027).">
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

          <p class="hero-bio" id="hero-summary">Dhruv Kithany is a triple-major undergraduate studying Computer Science, Statistics, and Mathematics at UW–Madison (Expected Dec 2027), building multi-agent systems, neural signal processing pipelines, and low-level runtime engines.</p>

          <div class="hero-cta-group" id="hero-cta-group">
            <a href="siris.html" class="hero-btn hero-btn-primary" id="hero-siris-btn">Read the SIRIS case study</a>
            <a href="experience.html" class="hero-btn hero-btn-secondary" id="hero-resume-btn">Experience</a>
            <a href="lab/" class="hero-btn hero-btn-secondary hero-lab-btn" id="hero-lab-btn">Enter the Lab →</a>
          </div>
          <p class="hero-now" id="hero-lab-note">Browse this 2D Classic Site below, or <strong>Enter the Lab</strong> for the interactive 3D workspace covering CS, statistics, mathematics, 2 research labs, and 3 engineering programs.</p>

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
  <title>Experience &amp; Research Roles, Dhruv Kithany</title>
  <meta name="description" content="Professional enterprise software engineering and academic machine learning research roles by Dhruv Kithany.">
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
    "description": "Dhruv Kithany is a triple-major undergraduate studying Computer Science, Statistics, and Mathematics at UW–Madison (Expected Dec 2027).",
    "worksFor": {{
      "@type": "Organization",
      "name": "University of Wisconsin-Madison",
      "url": "https://www.wisc.edu"
    }}
  }}
  </script>

  <meta property="og:type" content="website">
  <meta property="og:title" content="Experience &amp; Research Roles, Dhruv Kithany">
  <meta property="og:description" content="Professional enterprise software engineering and academic machine learning research roles by Dhruv Kithany.">
  <meta property="og:url" content="https://dhruvkithany.github.io/experience.html">
  <meta property="og:image" content="https://dhruvkithany.github.io/assets/images/og-experience.png">
  <meta name="twitter:image" content="https://dhruvkithany.github.io/assets/images/og-experience.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Experience &amp; Research Roles, Dhruv Kithany">
  <meta name="twitter:description" content="Professional enterprise software engineering and academic machine learning research roles by Dhruv Kithany.">

{shared_components.get_shared_head_assets()}
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2246%22 fill=%22%23070709%22 stroke=%22%23F4F3EF%22 stroke-width=%228%22/><text y=%2258%22 x=%2250%22 text-anchor=%22middle%22 font-family=%22monospace%22 font-weight=%22700%22 font-size=%2246%22 fill=%22%23F4F3EF%22>D</text></svg>">
</head>
<body class="theme-dark">
  <a href="#main-content" class="skip-link">Skip to main content</a>

{SHARED_HEADER}

  <main id="main-content" class="experience-page-wrap">
    <header class="experience-page-header">
      <h1 class="experience-page-title">Experience &amp; Research</h1>
      <p class="experience-page-desc">Complete technical breakdowns, quantitative telemetry, and architectural schematics across internships and university research (part-time academic research runs alongside summer industry roles).</p>
      <div class="experience-page-meta-bar">
        <span>AEPO Lab (Waisman Center)</span>
        <span class="sep">,</span>
        <span>IDiA Lab (Precision Medicine)</span>
        <span class="sep">,</span>
        <span>WISCURDS</span>
        <span class="sep">,</span>
        <span>Farm 2 Facts</span>
        <span class="sep">,</span>
        <span>Federated Hermes</span>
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
    print("Updating project pages (siris, stackscope, mindmesh, lumina, eagle, lobsim, nanoinfer, bitcheckers, defensivepredictor)...")
    # Project pages update
    for page_name in ['siris', 'stackscope', 'mindmesh', 'lumina', 'eagle', 'lobsim', 'nanoinfer', 'bitcheckers', 'defensivepredictor']:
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


def build_projects_page():
    print("Building projects.html...")
    all_rows_html = """<a href="siris.html" class="editorial-project-row" aria-label="SIRIS: Production Multi-Agent RAG Assistant case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-siris" data-layer="1" data-section="compute" data-date="2026"></span>
                <h3 class="editorial-project-title">SIRIS: Production Multi-Agent RAG Assistant</h3>
                <p class="editorial-project-outcome">Production intent router and multi-agent system automating enterprise governance workflows with user-delegated Microsoft Entra ID scoping.</p>
              </div>
              <div class="editorial-project-media editorial-project-media--diagram">
                <div class="siris-arch-diagram" id="siris-arch-diagram">
                  <svg class="siris-svg siris-svg--desktop" viewBox="0 0 520 280" width="520" height="280" role="img" aria-label="SIRIS architecture: Query and Entra ID token cross the user-scoped trust boundary into the Intent Router, fanning out to six specialists (Standards, Principles, Exceptions, PtBs, Roadmaps, PPDs), each connected one-to-one to its own data source.">
                    <defs>
                      <marker id="siris-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 0.5 L 5.5 3 L 0 5.5 z" fill="currentColor" />
                      </marker>
                    </defs>

                    <!-- Trust Boundary (broken top border around user-scoped legend) -->
                    <path class="siris-boundary" d="M 146 16 L 138 16 L 138 272 L 512 272 L 512 16 L 234 16" fill="none" stroke-dasharray="4 4" />
                    <text class="siris-lbl siris-lbl--hdr" x="152" y="20">user-scoped</text>

                    <!-- Column Headers -->
                    <text class="siris-lbl siris-lbl--hdr" x="320" y="40">specialists</text>
                    <text class="siris-lbl siris-lbl--hdr" x="426" y="40">data sources</text>

                    <!-- Col 1: Entry -->
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="8" y="160">Query + Entra ID</text>
                      <line class="siris-underline" x1="8" y1="165" x2="114" y2="165" />
                    </g>

                    <!-- Entry -> Router (with 3px boundary crossing tick) -->
                    <g class="siris-entry-arrow">
                      <path class="siris-conn" d="M 118 160 L 161 160" marker-end="url(#siris-arrow)" />
                      <line class="siris-tick" x1="138" y1="157" x2="138" y2="163" />
                    </g>

                    <!-- Col 2: Router (only gold element, L-brackets = text + 12px pad) -->
                    <g class="siris-node">
                      <path class="siris-bracket" d="M 166 152 L 166 144 L 174 144" />
                      <path class="siris-bracket" d="M 268 144 L 276 144 L 276 152" />
                      <path class="siris-bracket" d="M 166 168 L 166 176 L 174 176" />
                      <path class="siris-bracket" d="M 268 176 L 276 176 L 276 168" />
                      <text class="siris-lbl siris-lbl--node" x="221" y="164" text-anchor="middle">Intent Router</text>
                    </g>

                    <!-- Router -> 6 Specialists (vertical spine + 3px rounded branches) -->
                    <path class="siris-conn" d="M 280 160 L 296 160" />
                    <path class="siris-conn" d="M 296 160 L 296 63 Q 296 60 299 60 L 314 60" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 103 Q 296 100 299 100 L 314 100" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 143 Q 296 140 299 140 L 314 140" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 177 Q 296 180 299 180 L 314 180" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 217 Q 296 220 299 220 L 314 220" marker-end="url(#siris-arrow)" />
                    <path class="siris-conn" d="M 296 160 L 296 257 Q 296 260 299 260 L 314 260" marker-end="url(#siris-arrow)" />

                    <!-- Col 3 & Col 4: Six Specialists -> Six 12px Data Source Squares (1-to-1) -->
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="64">Standards</text>
                      <line class="siris-underline" x1="320" y1="68" x2="380" y2="68" />
                      <line class="siris-conn" x1="396" y1="60" x2="440" y2="60" />
                      <rect class="siris-slot" x="444" y="54" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="104">Principles</text>
                      <line class="siris-underline" x1="320" y1="108" x2="386" y2="108" />
                      <line class="siris-conn" x1="396" y1="100" x2="440" y2="100" />
                      <rect class="siris-slot" x="444" y="94" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="144">Exceptions</text>
                      <line class="siris-underline" x1="320" y1="148" x2="386" y2="148" />
                      <line class="siris-conn" x1="396" y1="140" x2="440" y2="140" />
                      <rect class="siris-slot" x="444" y="134" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="184">PtBs</text>
                      <line class="siris-underline" x1="320" y1="188" x2="348" y2="188" />
                      <line class="siris-conn" x1="396" y1="180" x2="440" y2="180" />
                      <rect class="siris-slot" x="444" y="174" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="224">Roadmaps</text>
                      <line class="siris-underline" x1="320" y1="228" x2="374" y2="228" />
                      <line class="siris-conn" x1="396" y1="220" x2="440" y2="220" />
                      <rect class="siris-slot" x="444" y="214" width="12" height="12" />
                    </g>
                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="320" y="264">PPDs</text>
                      <line class="siris-underline" x1="320" y1="268" x2="348" y2="268" />
                      <line class="siris-conn" x1="396" y1="260" x2="440" y2="260" />
                      <rect class="siris-slot" x="444" y="254" width="12" height="12" />
                    </g>
                  </svg>

                  <!-- Mobile Vertical SVG (<768px) -->
                  <svg class="siris-svg siris-svg--mobile" viewBox="0 0 300 340" width="300" height="340" aria-hidden="true">
                    <defs>
                      <marker id="siris-arrow-m" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 0.5 L 5.5 3 L 0 5.5 z" fill="currentColor" />
                      </marker>
                    </defs>

                    <g class="siris-node">
                      <text class="siris-lbl siris-lbl--node" x="150" y="22" text-anchor="middle">Query + Entra ID</text>
                      <line class="siris-underline" x1="97" y1="27" x2="203" y2="27" />
                    </g>

                    <g class="siris-entry-arrow">
                      <path class="siris-conn" d="M 150 30 L 150 74" marker-end="url(#siris-arrow-m)" />
                      <line class="siris-tick" x1="147" y1="54" x2="153" y2="54" />
                    </g>

                    <path class="siris-boundary" d="M 24 54 L 16 54 L 16 330 L 284 330 L 284 54 L 106 54" fill="none" stroke-dasharray="4 4" />
                    <text class="siris-lbl siris-lbl--hdr" x="30" y="58">user-scoped</text>

                    <g class="siris-node">
                      <path class="siris-bracket" d="M 95 88 L 95 80 L 103 80" />
                      <path class="siris-bracket" d="M 197 80 L 205 80 L 205 88" />
                      <path class="siris-bracket" d="M 95 104 L 95 112 L 103 112" />
                      <path class="siris-bracket" d="M 197 112 L 205 112 L 205 104" />
                      <text class="siris-lbl siris-lbl--node" x="150" y="100" text-anchor="middle">Intent Router</text>
                    </g>

                    <text class="siris-lbl siris-lbl--hdr" x="76" y="138">specialists</text>
                    <text class="siris-lbl siris-lbl--hdr" x="198" y="138">data sources</text>

                    <path class="siris-conn" d="M 150 116 L 150 128 L 48 128 L 48 310" />
                    <path class="siris-conn" d="M 48 160 L 70 160" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 190 L 70 190" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 220 L 70 220" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 250 L 70 250" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 280 L 70 280" marker-end="url(#siris-arrow-m)" />
                    <path class="siris-conn" d="M 48 310 L 70 310" marker-end="url(#siris-arrow-m)" />

                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="164">Standards</text><line class="siris-conn" x1="158" y1="160" x2="210" y2="160" /><rect class="siris-slot" x="214" y="154" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="194">Principles</text><line class="siris-conn" x1="158" y1="190" x2="210" y2="190" /><rect class="siris-slot" x="214" y="184" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="224">Exceptions</text><line class="siris-conn" x1="158" y1="220" x2="210" y2="220" /><rect class="siris-slot" x="214" y="214" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="254">PtBs</text><line class="siris-conn" x1="158" y1="250" x2="210" y2="250" /><rect class="siris-slot" x="214" y="244" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="284">Roadmaps</text><line class="siris-conn" x1="158" y1="280" x2="210" y2="280" /><rect class="siris-slot" x="214" y="274" width="12" height="12" /></g>
                    <g class="siris-node"><text class="siris-lbl siris-lbl--node" x="76" y="314">PPDs</text><line class="siris-conn" x1="158" y1="310" x2="210" y2="310" /><rect class="siris-slot" x="214" y="304" width="12" height="12" /></g>
                  </svg>

                  <span class="sr-only">SIRIS architecture: Query and Entra ID token sit outside the user-scoped trust boundary, crossing into the Intent Router which fans out to six specialists (Standards, Principles, Exceptions, PtBs, Roadmaps, PPDs), each connected one-to-one to its own data source.</span>
                </div>
              </div>
            </a>

            <a href="stackscope.html" class="editorial-project-row" aria-label="StackScope: C0 Bytecode Virtual Machine & Visualizer case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-stackscope" data-layer="3" data-section="compute" data-date="2026"></span>
                <h3 class="editorial-project-title">StackScope: C0 Bytecode Virtual Machine &amp; Visualizer</h3>
                <p class="editorial-project-outcome">Portable C11 virtual machine executing C0 bytecode across 55 opcodes (53 active + 2 stubs) with 90.5% core coverage on 48/48 tests (97.1% incl. bounds regressions) and interactive step-debugging.</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/stackscope_visualizer.png" alt="StackScope C0 bytecode VM debugger showing disassembly, operand stack, and call stack" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>

            <a href="mindmesh.html" class="editorial-project-row" aria-label="MindMesh: EEG Emotion Decoding Pipeline case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-mindmesh" data-layer="2" data-section="compute" data-date="2026"></span>
                <h3 class="editorial-project-title">MindMesh: EEG Emotion Decoding Pipeline</h3>
                <p class="editorial-project-outcome">End-to-end machine learning pipeline decoding 27 fine-grained emotions from EEG signals across 88 subjects and 11,235 EEG segments (2,331 recordings) at 31.58% Top-1 (8.5x chance, 5-fold GroupKFold).</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/mindmesh_manifold.webp" alt="MindMesh high-dimensional EEG manifold geometry visualization" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>

            <a href="lumina.html" class="editorial-project-row" aria-label="Lumina: Real-Time Presentation Coaching HUD case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-lumina" data-layer="4" data-section="compute" data-date="2025"></span>
                <h3 class="editorial-project-title">Lumina: Real-Time Presentation Coaching HUD</h3>
                <p class="editorial-project-outcome">Real-time computer vision pipeline tracking 468 3D facial landmarks and 33 skeletal points at 15 FPS (640&times;480 config; 100 ms HUD poll / 16 ms QTimer anim) with 4.0 s VAD stall detection.</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/lumina_preview.webp" alt="Lumina facial landmark mesh and presenter coaching HUD interface" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>

            <a href="lobsim.html" class="editorial-project-row" aria-label="LobSim: Rust Limit Order Book & WASM Backtester (In Development) case study">
              <div class="editorial-project-main">
                <h3 class="editorial-project-title">LobSim: Rust Limit Order Book &amp; WASM Backtester (In Development)</h3>
                <p class="editorial-project-outcome">Zero-allocation Rust matching engine (arena + flat multi-word u64 bitmap + intrusive FIFO) and event-driven backtester compiled to a 119.6 KiB (122,514 B) WASM Web Worker, measured at 6.90M msgs/s native (Dec 20; p50 = 100 ns, p99 = 200 ns, 1.16x vs BTreeMap oracle).</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/lobsim_preview.png" alt="LobSim live WebAssembly limit order book terminal" class="editorial-project-thumb" width="480" height="300" loading="lazy">
              </div>
            </a>

            <a href="nanoinfer.html" class="editorial-project-row" aria-label="NanoInfer: C++20 GPT-2 124M Inference Engine case study">
              <div class="editorial-project-main">
                <h3 class="editorial-project-title">NanoInfer: C++20 GPT-2 124M Inference Engine</h3>
                <p class="editorial-project-outcome">Zero-dependency C++20 GPT-2 runtime with 50,257-token BPE tokenizer, contiguous KV-cache, and 32-element Q8_0 block quant: FP32 12.69 tok/s (PPL 106.482), Q8_0 52.64 tok/s (PPL 109.279, 222.6 MiB RSS), Q8_0 + KV-INT8 57.30 tok/s (PPL 111.985, 205.1 MiB RSS), N=15 WikiText-2 sample; 5.65e-04 max FP32 logit diff vs HuggingFace (trace demo).</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/nanoinfer_preview.png" alt="NanoInfer recorded GPT-2 124M token heat stream and probability spectrum" class="editorial-project-thumb" width="480" height="300" loading="lazy">
              </div>
            </a>

            <a href="bitcheckers.html" class="editorial-project-row" aria-label="BitCheckers: 32-Square Bitboard PVS Engine case study">
              <div class="editorial-project-main">
                <h3 class="editorial-project-title">BitCheckers: 32-Square Bitboard PVS Engine</h3>
                <p class="editorial-project-outcome">C++20 English Draughts engine (portable &lt;bit&gt;) packing 32 playable squares into uint32_t bitmasks with Iterative Deepening PVS: PVS 119,277 vs alpha-beta 119,708 nodes (−0.4% net), Perft D1–D7 exact parity (C++ and JS, 10/10 tests), handcrafted eval (no ML), and 3.90M/s native NPS (4.50M/s endgame; 1.64M–9.73M/s hybrid-core variance).</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/bitcheckers_preview.png" alt="BitCheckers 32-square bitboard engine arena mid-game" class="editorial-project-thumb" width="480" height="300" loading="lazy">
              </div>
            </a>

            <a href="defensivepredictor.html" class="editorial-project-row" aria-label="Football Pre-Snap Defensive Predictor (In Development) case study">
              <div class="editorial-project-main">
                <h3 class="editorial-project-title">Football Pre-Snap Defensive Predictor (In Development)</h3>
                <p class="editorial-project-outcome">End-to-end YOLOv8n + homography + LightGBM pipeline on 15,959 modeled Big Data Bowl plays (16,124 raw, 165 kneels dropped; 370,852 tracking rows), reaching 80.05% dropback man/zone accuracy, 76.74% run/pass accuracy, and 0.9624 mAP@0.5 player detection.</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/defensive_predictor.png" alt="Football Pre-Snap Defensive Predictor application" class="editorial-project-thumb" width="480" height="300" loading="lazy">
              </div>
            </a>"""
    page_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>All Projects, Dhruv Kithany</title>
  <meta name="description" content="Complete engineering projects by Dhruv Kithany across multi-agent systems, Rust matching engines, C++ inference, and computer vision.">
  <link rel="canonical" href="https://dhruvkithany.github.io/projects.html">
{shared_components.get_shared_head_assets()}
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2246%22 fill=%22%23070709%22 stroke=%22%23F4F3EF%22 stroke-width=%228%22/><text y=%2258%22 x=%2250%22 text-anchor=%22middle%22 font-family=%22monospace%22 font-weight=%22700%22 font-size=%2246%22 fill=%22%23F4F3EF%22>D</text></svg>">
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>

{SHARED_HEADER}

  <main id="main-content" class="experience-page-wrap">
    <header class="experience-page-header">
      <h1 class="experience-page-title">All Projects</h1>
      <p class="experience-page-desc">Production multi-agent architectures, zero-allocation Rust and C++ engines, and applied machine learning pipelines.</p>
    </header>

    <div class="editorial-project-list">
      {all_rows_html}
    </div>
  </main>

{SHARED_FOOTER}

  <script src="assets/js/main.js"></script>
</body>
</html>"""
    with open(os.path.join(ROOT, 'projects.html'), 'w', encoding='utf-8') as f:
        f.write(page_html)
    print("Generated projects.html!")

if __name__ == '__main__':
    build_projects_page()
    build_home()
    build_experience_page()
    update_project_pages()
    update_writing_hub()
    print("All pages successfully built by build_site.py!")
