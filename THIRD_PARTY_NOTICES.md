# Third-party notices / 第三方声明

## Upstream and third-party components

This plugin is an independent project and is not affiliated with the upstream project.
The fire slider, its shader presentation, and the effort-menu interception are adapted
from the aurora effort-card implementation in the community `dsh-ui-web` project.
The Claude-style matrix and compact slider are adapted separately from
[`Nwflower/dsh-claude-style`](https://github.com/Nwflower/dsh-claude-style).
The Ripple matrix appearance is a separate effort-level adaptation from the same
project's effort picker: its selection rings/halos, sparks, light sweeps and glow
wave, together with the strength helpers and maximum-level energy-matrix
treatment, are used under that project's MIT license without changing the
existing Claude matrix slider.
The Codex glow appearance is a separate effort-slider adaptation inspired by
[`xinxing1708/DSH-Codex-Style`](https://github.com/xinxing1708/DSH-Codex-Style):
its compact card and heading placement, blue-to-purple rail, white round knob,
star drift at the maximum level and violet apex glow informed the independently
implemented `codex-slider.tsx` / `codex.module.css`. The upstream theme's other
components and assets are not bundled here. The attribution is limited to the
MIT-licensed reference material and does not imply endorsement.

| Project or package | Source | License | Used by this plugin |
| --- | --- | --- | --- |
| **dsh-ui-web** | https://github.com/CAPTAIN1275/dsh-ui-web | Apache-2.0 | Upstream repository and shared web UI reference |
| `@captain1275/dsh-web-ui-all` v0.2.4 | `dsh-ui-web` repository | Apache-2.0 | Aggregated web UI package reference |
| `@captain1275/dsh-client-ui-skin-aurora` v0.2.4 | `packages/skins/aurora` | BSD-3-Clause | Fire effort card, shader presentation, and menu integration reference |
| `dsh-claude-style` | https://github.com/Nwflower/dsh-claude-style | MIT | Claude effort matrix solver, canvas animation, slider geometry, and motion reference; effort-level selection ring/halo, spark, light-sweep and glow-wave FX, strength helpers, and maximum-level energy-matrix treatment for Ripple matrix |
| `DSH-Codex-Style` v0.3.0 | https://github.com/xinxing1708/DSH-Codex-Style | MIT | Reference for the Codex glow effort slider: compact card, blue-to-purple rail with a white knob, star drift and maximum-level violet bloom |

The host-specific DOM lifecycle, DSH settings integration, model-directory writes,
accessibility labels, and CSS token adaptation are implemented by this plugin.

The original fire implementation remains covered by the Apache-2.0 and BSD-3-Clause
notices below. The Claude matrix and compact slider additions, together with the
separate Ripple matrix effort-level FX and strength helpers, are covered by the MIT
notices below. The Codex glow slider is covered by its own MIT notice below.

## Big Fat Fish slider artwork / 大肥鱼滑块素材

The `fish` (大肥鱼) slider bundles four raster assets under `assets/fish/` and inlines
them into `lib/client.js` as data URLs. They are **not** original plugin artwork and
are **not** covered by this plugin's BSD-3-Clause license; all rights remain with
their original authors. No license text was published alongside the sources.

| Asset | Provenance | Changes made |
| --- | --- | --- |
| `assets/fish/fish-idle.webp` (297×227), `assets/fish/fish-sparks.webp` (55×54), `assets/fish/fish-tail.webp` (180×69) | Extracted from the reference image supplied by the user in this project conversation on 2026-12-31 (a screenshot of a fish-character slider on a blue-outlined rail with whale-tail watermark and two blue speech sparks). Its original illustrator, publication URL and license were not included. | The character portrait was isolated from the white page and blue track, given a redrawn white die-cut outline and soft blue aura, and cropped to 297×227; the two blue speech sparks were isolated from the same screenshot (55×54); the whale-tail and wave watermark was isolated from the fill end (180×69). All exported as WebP. Used as the 84×64px sticker knob, the bouncing accent above it, and the drifting watermark at the left end of the fill. |
| `assets/fish/fish-grabbed-strip.webp` | Derived from an online 大肥鱼 reaction animation: the 320×320, 33-frame GIF `3c773cef364a7b9f3f0ea39740662a97e160b25ac65714fbccf1cef12cc936c7.gif` hosted at `https://cdn2.mfuns.net/static/3c773cef364a7b9f3f0ea39740662a97e160b25ac65714fbccf1cef12cc936c7.gif`, published with the MFuns article 「蓝色大肥鱼～」 at https://www.mfuns.net/article/123088 (accessed 2026-12-31). That article credits `@薄暮暝HakuboME` (https://www.mfuns.net/member/75461) and `@薄暮絵儚HakuboEMO` (https://www.mfuns.net/member/84176) for providing most of its images, but does not identify the individual illustrator of this GIF. The same meme pack is also indexed on 求表情网 (https://www.qiubiaoqing.com/) under 「大肥鱼」. | Sampled every second frame (indices 0,2,…,30 → 16 frames), flattened onto white, resized to 160×160 each, concatenated horizontally into a 2560×160 WebP strip for CSS `steps(16)` playback. |
| `assets/fish/char-source.webp` (archival only) | Supplied by the user in this project conversation as the 大肥鱼 character's transparent-background illustration; its author and original publication URL were not included. | Kept in the repository for provenance of the earlier version; no longer imported by the client or inlined into `lib/client.js`. Earlier versions cropped it to the alpha bounds, padded to a square canvas, resized to 256×256 and exported it as WebP. |

These assets (three derived from the user's reference screenshot and one from the
online reaction GIF) were included at the user's request for this personal slider style.
If you are a rights holder and want an asset removed or replaced, please open an
issue on this repository and it will be swapped in a follow-up release.

## Little Whale slider artwork / 小鲸鱼滑块素材

The `whale` (小鲸鱼) slider bundles three raster assets under `assets/whale/` and inlines
them into `lib/client.js` as data URLs. They are derived from the 1188×314 reference image
supplied by the user in this project conversation on 2026-12-31 (a blue whale resting on
the left end of a blue-outlined capsule rail, a bow-tied tail and droplets on the right,
and a bright blue wave-and-sparkle fill). The original illustrator, publication URL and
license were not included with that reference. These assets are **not** original plugin
artwork and are **not** covered by this plugin's BSD-3-Clause license; all rights remain
with their original authors.

| Asset | Provenance | Changes made |
| --- | --- | --- |
| `assets/whale/whale-head.webp` (326×252) | Left end of the user-supplied reference image: whale, bubbles and water spout. | Isolated from the near-white backdrop, completed the white face/body silhouette, added a lightly redrawn white sticker outline around the art, cropped to 326×252 and exported as WebP. Used as the fixed left-end whale ornament. |
| `assets/whale/whale-tail.webp` (233×240) | Right end of the same reference image: bow-tied tail fin, two droplets and the rail's rounded right end cap. | Isolated from the white backdrop, kept the outer rail ring and cap, made the inner navy channel transparent by colour key so the dynamic fill can reach the cap, cropped to 233×240 and exported as WebP. Used as the fixed right-end ornament over the rail. |
| `assets/whale/whale-fill.webp` (769×71) | Wave and four-point-sparkle fill segment of the same reference image. | Cropped the un-capped interior (336–700 × 167–238) before the reference's rounded fill end, mirrored/extended the wave pattern to the 769px full inner-rail width, and exported as WebP. Used as the fill artwork revealed by the continuous progress variable. |

All three assets were included at the user's request for this personal slider style and
were only cropped, isolated, colour-keyed, mirrored/extended and repacked as WebP without
changing the original rights holders. If you are a rights holder and want an asset removed
or replaced, please open an issue on this repository and it will be swapped in a follow-up
release.

## Apache License 2.0

Copyright 2026 zhu1090093659 (linxin), CAPTAIN1275

```text
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the acting entity and all other entities
      that control, are controlled by, or are under common control with that
      entity. For the purposes of this definition, "control" means (i) the
      power, direct or indirect, to cause the direction or management of such
      entity, whether by contract or otherwise, or (ii) ownership of fifty
      percent (50%) or more of the outstanding shares, or (iii) beneficial
      ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation source,
      and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but not
      limited to compiled object code, generated documentation, and
      conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or Object
      form, made available under the License, as indicated by a copyright
      notice that is included in or attached to the work (an example is
      provided in the Appendix below).

      "Derivative Works" shall mean any work of authorship, whether in
      Source or Object form, that is based on (or derived from) the Work and
      for which the editorial revisions, annotations, elaborations, or other
      modifications represent, as a whole, an original work of authorship.
      For the purposes of this License, Derivative Works shall not include
      works that remain separable from, or merely link (or bind by name) to
      the interfaces of, the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including the
      original version of the Work and any modifications or additions to that
      Work or Derivative Works thereof, that is intentionally submitted to
      Licensor for inclusion in the Work by the copyright owner or by an
      individual or Legal Entity authorized to submit on behalf of the
      copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent to
      the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable by
      such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s) with
      the Work to which such Contribution(s) was submitted. If You institute
      patent litigation against any entity (including a cross-claim or
      counterclaim in a lawsuit) alleging that the Work or a Contribution
      incorporated within the Work constitutes direct or contributory patent
      infringement, then any patent licenses granted to You under this
      License for that Work shall terminate as of the date such litigation
      is filed.

   4. Redistribution. You may reproduce and distribute copies of the Work
      or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You meet
      the following conditions:

      (a) You must give any other recipients of the Work or Derivative
          Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works that
          You distribute, all copyright, patent, trademark, and attribution
          notices from the Source form of the Work, excluding those notices
          that do not pertain to any part of the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one of
          the following places: within a NOTICE text file distributed as
          part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and do not
          modify the License. You may add Your own attribution notices
          within Derivative Works that You distribute, alongside or as an
          addendum to the NOTICE text from the Work, provided that such
          additional attribution notices cannot be construed as modifying
          the License.

      You may add Your own copyright statement to Your modifications and may
      provide additional or different license terms and conditions for use,
      reproduction, or distribution of Your modifications, or for any such
      Derivative Works as a whole, provided Your use, reproduction, and
      distribution of the Work otherwise complies with the conditions stated
      in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work by
      You to the Licensor shall be under the terms and conditions of this
      License, without any additional terms or conditions. Notwithstanding
      the above, nothing herein shall supersede or modify the terms of any
      separate license agreement you may have executed with Licensor
      regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or agreed
      to in writing, Licensor provides the Work (and each Contributor
      provides its Contributions) on an "AS IS" BASIS, WITHOUT WARRANTIES
      OR CONDITIONS OF ANY KIND, either express or implied, including,
      without limitation, any warranties or conditions of TITLE,
      NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A PARTICULAR
      PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the Work
      (including but not limited to damages for loss of goodwill, work
      stoppage, computer failure or malfunction, or any and all commercial
      damages or losses), even if such Contributor has been advised of the
      possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing the
      Work or Derivative Works thereof, You may choose to offer, and charge
      a fee for, acceptance of support, warranty, indemnity, or other
      liability obligations and/or rights consistent with this License.
      However, in accepting such obligations, You may act only on Your own
      behalf and on Your sole responsibility, not on behalf of any other
      Contributor, and only if You agree to indemnify, defend, and hold each
      Contributor harmless for any liability incurred by, or claims asserted
      against, such Contributor by reason of your accepting any warranty or
      additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      Copyright [yyyy] [name of copyright owner]

      Licensed under the Apache License, Version 2.0 (the "License");
      you may not use this file except in compliance with the License.
      You may obtain a copy of the License at

          http://www.apache.org/licenses/LICENSE-2.0

      Unless required by applicable law or agreed to in writing, software
      distributed under the License is distributed on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
      See the License for the specific language governing permissions and
      limitations under the License.
```

## BSD 3-Clause License

Copyright (c) 2026, dsh-web-ui-custom contributors
All rights reserved.

```text
Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors
   may be used to endorse or promote products derived from this software
   without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE
LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
POSSIBILITY OF SUCH DAMAGE.
```

## dsh-claude-style effort matrix and ripple effects

The effort matrix field solver and canvas animation in
`src/client/effort/claude-matrix.tsx` are adapted from the effort picker in
[`Nwflower/dsh-claude-style`](https://github.com/Nwflower/dsh-claude-style),
Copyright (c) 2026 Nwflower. The slider geometry and motion in
`src/client/effort/effort.module.css` are likewise based on that project's
MIT-licensed effort picker. The host-specific DOM lifecycle and CSS tokens have
been adapted for this plugin.

The Ripple matrix appearance, via `src/client/effort/ripple-fx.ts`, separately
adapts the effort-level selection FX from the same upstream MIT-licensed effort
picker: its rings/halos, sparks, light sweeps, and warm glow wave, together with
the strength helpers and maximum-level energy-matrix treatment. These adapted
parts are used for the `ripple` style independently of the existing Claude matrix
slider and are distributed under the MIT license below. This attribution is
limited to the upstream effort-picker material and does not grant rights to other
upstream components or assets offered under different terms.

MIT License

Copyright (c) 2026 Nwflower

```text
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
```

## DSH-Codex-Style — Codex glow slider reference

The Codex glow appearance (`sliderStyle: "codex"`) in
`src/client/effort/codex-slider.tsx` and
`src/client/effort/codex.module.css` is a separate effort-slider adaptation
inspired by the MIT-licensed
[`xinxing1708/DSH-Codex-Style`](https://github.com/xinxing1708/DSH-Codex-Style)
theme, version 0.3.0. The reference describes a compact reasoning-effort card
with a blue-to-purple track, a white circular knob, drifting stars at the
highest level and a violet glow behind the apex. This repository implements its
own React, pointer, keyboard, persistence and accessibility integration for the
DSH effort picker and does not bundle the upstream theme package, its other
components or its artwork. The DSH aliases and reduced-motion behavior are
local adaptations. Full upstream license text follows.

MIT License

Copyright (c) 2026 xinxing1708 and DSH-Codex-Style contributors

```text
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
```
