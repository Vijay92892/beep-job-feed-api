# Implementation Notes
1. Fixed case-insensitive city normalization and alias handling.
2. Fixed experience parsing to select minimum years from ranges.
3. Fixed duplicate detection using normalized company, title and city.
4. Reused the existing fresher eligibility logic.
5. Added city and partial job-title search with newest-first sorting.
6. Added FastAPI endpoints with query validation.
7. Added API tests without modifying the original tests.
8. Preserved the supplied fictional dataset and project structure.
9. No existing functionality or source data was intentionally discarded.