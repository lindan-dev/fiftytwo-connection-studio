# Architecture rules

- Initialize HeyCatch once at module scope in the client entry point using a static import; its autocapture handles page views, clicks, SPA navigation, and reserved short-link forwarding without duplicate listeners.
- Tag this separate promotional site as `landing`; authenticated app activity and completed App Store installations occur outside this project and must not be inferred from website clicks.