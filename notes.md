
# Implementation Notes

1. Fixed case-sensitive city normalization and added consistent alias handling.
2. Fixed experience parsing to select the minimum year value from ranges.
3. Fixed duplicate detection using normalized company, title, and city.
4. Reused the existing fresher filtering logic.
5. Added search by city and partial job-title matching.
6. Added newest-first sorting using the posted_on field.
7. Built REST endpoints using FastAPI.
8. Added automated API tests without modifying the original tests.
9. Kept the supplied JSON dataset and existing project structure.
10. No existing functionality or source data was intentionally discarded.
