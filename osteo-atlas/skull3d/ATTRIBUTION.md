# Skull 3D model — attribution

**BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan.**

- Source database: BodyParts3D / Anatomography, version 3.0 (2011-09-15), Database Center for Life Science (DBCLS), Japan — http://lifesciencedb.jp/bp3d/ , data archive DOI: http://doi.org/10.18908/lsdba.nbdc00837-000
- Mesh files taken from the STL mirror by Kevin M. Moerman: https://github.com/Kevin-Mattheus-Moerman/BodyParts3D (`assets/BodyParts3D_data/stl/FMA*.stl`)
- License: Creative Commons Attribution-ShareAlike 2.1 Japan (CC BY-SA 2.1 JP) — https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en
- Reference: Mitsuhashi N, Fujieda K, Tamura T, Kawamoto S, Takagi T, Okubo K. *BodyParts3D: 3D structure database for anatomical concepts.* Nucleic Acids Res. 2009;37(Database issue):D782-5. https://doi.org/10.1093/nar/gkn613

## Modifications (this derivative is also CC BY-SA 2.1 JP)
`skull.bin` / `skull.json` were derived from the FMA meshes below: rotated to Y-up / face +Z / patient-left +X, centered on the assembled skull's bounding-box center and scaled to a unit bounding sphere (1 unit = 126.64 mm); quadric-edge-collapse decimated (MeshLab / pymeshlab, topology preserved); smooth normals with a 60° crease; the 14 upper and 14 lower permanent teeth merged into `teeth_upper` / `teeth_lower`.

| part id | FMA id(s) | FMA name |
|---|---|---|
| frontal | FMA52734 | frontal bone |
| parietal_l / parietal_r | FMA52789 / FMA52788 | left / right parietal bone |
| occipital | FMA52735 | occipital bone |
| temporal_l / temporal_r | FMA52739 / FMA52738 | left / right temporal bone |
| sphenoid | FMA52736 | sphenoid bone |
| ethmoid | FMA52740 | ethmoid |
| zygomatic_l / zygomatic_r | FMA52893 / FMA52892 | left / right zygomatic bone |
| maxilla_l / maxilla_r | FMA53650 / FMA53649 | left / right maxilla |
| nasal_l / nasal_r | FMA53648 / FMA53647 | left / right nasal bone |
| lacrimal_l / lacrimal_r | FMA53646 / FMA53645 | left / right lacrimal bone |
| palatine_l / palatine_r | FMA53656 / FMA53655 | left / right palatine bone |
| concha_l / concha_r | FMA54738 / FMA54737 | left / right inferior nasal concha |
| vomer | FMA9710 | vomer |
| mandible | FMA52748 | mandible |
| teeth_upper | FMA55680–55683, 55688–55691, 55697–55700, 55798, 55799 | upper secondary teeth (no third molars) |
| teeth_lower | FMA55686, 55687, 55692–55695, 55703–55706, 57140–57143 | lower secondary teeth (no third molars) |

Processing scripts: `process.py` (build) and `preview.py` (QA renders), kept outside the pack in the agent scratch folder.
