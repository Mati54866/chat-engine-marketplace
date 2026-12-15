# Architecture Overview

## Overview

`chat-engine-marketplace` is a React peer-to-peer textbook marketplace powered by **Ant Design** for UI components and **Chat Engine** (`react-chat-engine`) for real-time buyer-seller messaging.

## Directory Structure

- `src/data/` — Shared React context (`context.js`) and seed seller/listing definitions (`index.js`)
- `src/ListingsPage/` — Marketplace grid displaying available listings
- `src/DetailsPage/` — Product detail view and direct-chat initiation (`getOrCreateChat.js`, `Chat.js`)
- `src/ChatsPage/` — Full-page Chat Engine inbox for active buyer/seller conversations
- `src/Navbar/` — Navigation bar and user switching/creation modal (`UserModal.js`, `createUser.js`, `getUsers.js`)
- `src/components/` — Reusable Ant Design UI components (`EmptyState.js`, `ListingBadge.js`, `SellerAvatar.js`, `LoadingSpinner.js`, `ErrorBanner.js`, `PriceTag.js`, `SearchInput.js`, exported via `index.js`)
- `src/hooks/` — Custom React hooks (`useDebounce.js`, `useSavedListings.js`, `useClipboard.js`, `useDisclosure.js`, `useMediaQuery.js`, exported via `index.js`)
- `src/utils/` — Pure helpers for pricing, listing filters/sorting, validation, storage, dates, strings, pagination, clipboard, and chat payloads (exported via `index.js`)

## Environment Configuration

Copy `.env.example` to `.env` and set `REACT_APP_CHAT_ENGINE_PROJECT_ID` with your Chat Engine project ID before running `yarn start`.
