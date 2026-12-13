Miette – walking graph of Paris
================================

walk-graph.bin is the street network the Miette app uses to draw walking routes
on the phone, without any server.

It is derived from OpenStreetMap data:
  © OpenStreetMap contributors — https://www.openstreetmap.org/copyright
and is made available under the Open Database License (ODbL) 1.0:
  https://opendatacommons.org/licenses/odbl/1-0/

Data: ways tagged highway=footway, pedestrian, path, steps, living_street,
residential, service, unclassified, tertiary, secondary, primary (and links),
track, cycleway, corridor, road, without foot/access=no|private; Paris
(48.810,2.215 – 48.907,2.480) plus 1.5 km around each bakery outside it.
Downloaded from the Overpass API on 2026-12-12.

Format (all integers are LEB128 varints, signed ones zigzag-encoded):
  "WG1"
  Q                         coordinates are degrees × Q (100000)
  node count×2, then per node: Δlat, Δlng (delta from the previous node)
  edge count, then per edge: Δa (from the previous edge's a), b − a,
                             length in decimetres
  geometry length, then per edge (all zigzag): point count, then Δlat, Δlng per point
                             (from the edge's start node, then from the previous point)
