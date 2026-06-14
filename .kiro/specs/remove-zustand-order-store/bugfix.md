# Bugfix Requirements Document

## Introduction

The SATSET application currently uses Zustand (`useOrderStore`) with localStorage to manage order state on the client side. This architectural approach causes critical synchronization failures across different user browsers. When a customer (Alvin) places an order and a hustler (Greg) accepts it, the order data exists only in each user's separate browser storage, not synchronized through the database. This results in:
- Active order banners disappearing when the database state changes
- Order ID mismatches between frontend (ORD-{timestamp}) and backend (ORD-YYYYMMDD-XXX)
- Inability for users to see the real-time state of orders across different devices or browsers

This bugfix removes the Zustand order store entirely and replaces all order state management with direct database API calls, ensuring all users see consistent, synchronized order data.

---

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN a customer places an order through the Cart page THEN the system generates a Zustand-specific order ID (`ORD-{timestamp}`) that differs from the database-generated ID (`ORD-YYYYMMDD-XXX`), causing order lookup failures

1.2 WHEN a hustler accepts a pending order THEN the order assignment is recorded in the database but the customer's browser Zustand store is not updated, causing the active order banner to disappear from the customer's view

1.3 WHEN a customer views their active order on one device and the hustler updates the order status THEN the customer's active order banner does not reflect the database state because it reads from localStorage instead of the database

1.4 WHEN multiple users (customer and hustler) interact with the same order THEN each browser maintains its own isolated Zustand state in localStorage, preventing cross-user synchronization

1.5 WHEN the Cart page creates an order in the database THEN the system stores the order in both the database and Zustand with mismatched IDs, causing subsequent API calls with Zustand IDs to fail

1.6 WHEN a user switches devices or browsers THEN their Zustand order state does not transfer because localStorage is device-specific, creating inconsistent user experiences

1.7 WHEN MainNavbar checks for active orders THEN it reads from `useOrderStore()` which contains stale or missing data instead of querying the database for the current order state

1.8 WHEN Customer Profile or Hustler Profile checks for active orders to block mode switching THEN the check uses Zustand state which may not reflect recent database changes made by other users

---

### Expected Behavior (Correct)

2.1 WHEN a customer places an order through the Cart page THEN the system SHALL use only the database-generated order ID (`ORD-YYYYMMDD-XXX`) for all subsequent order operations

2.2 WHEN a hustler accepts a pending order THEN the system SHALL update the database with the hustler assignment and all users SHALL see the updated order state when they query the database

2.3 WHEN a customer views their active order on any device THEN the system SHALL fetch the current order state from the database API endpoint (`/api/orders?userId={id}&status=ACTIVE`), reflecting all recent updates

2.4 WHEN multiple users (customer and hustler) interact with the same order THEN the system SHALL synchronize all order data through the database, ensuring consistent state across all users

2.5 WHEN the Cart page creates an order in the database THEN the system SHALL use the database-returned order ID to redirect to the tracking page without storing any order state in Zustand

2.6 WHEN a user switches devices or browsers THEN the system SHALL retrieve their order state from the database, providing consistent experiences across all devices

2.7 WHEN MainNavbar checks for active orders THEN the system SHALL query the database API endpoint (`/api/orders?userId={id}&status=ACTIVE` or `/api/orders?hustlerId={id}&status=ACTIVE`) to display accurate active order banners

2.8 WHEN Customer Profile or Hustler Profile checks for active orders to block mode switching THEN the system SHALL query the database API endpoint to ensure the check reflects the current database state

---

### Unchanged Behavior (Regression Prevention)

3.1 WHEN a user navigates to the tracking page with a valid order ID THEN the system SHALL CONTINUE TO display the order details and real-time status

3.2 WHEN a hustler views pending orders on the hustler home page THEN the system SHALL CONTINUE TO display all unassigned orders (status=PENDING)

3.3 WHEN a user completes the order flow (place → track → complete) THEN the system SHALL CONTINUE TO transition through all expected order statuses (PENDING → CONFIRMED → PICKED_UP → DELIVERED)

3.4 WHEN the Chat page loads with an order ID THEN the system SHALL CONTINUE TO display the chat interface with order context

3.5 WHEN a hustler completes pickup or delivery actions THEN the system SHALL CONTINUE TO update the order status in the database

3.6 WHEN order history is displayed on profile pages THEN the system SHALL CONTINUE TO show all historical orders for the user

3.7 WHEN API endpoints receive order requests THEN the system SHALL CONTINUE TO validate authentication and authorization before processing

3.8 WHEN the order detail page displays order information THEN the system SHALL CONTINUE TO show all order metadata including items, pricing, delivery address, and status

3.9 WHEN users access protected routes THEN the system SHALL CONTINUE TO enforce authentication checks

3.10 WHEN the cart calculates order totals THEN the system SHALL CONTINUE TO compute item totals, delivery fees, and service fees correctly
