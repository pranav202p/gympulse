# 003: Own UI components on CSS variables

Status: accepted, 2026-12-23

## Context
The product needs a distinct look and a small bundle, and uses few kinds of components.

## Decision
Build components on CSS variables. Use Angular CDK for dialogs and focus handling, installed by the first slice that needs it. No UI kit.

## Consequences
Accessibility of each component is our responsibility and is part of its tests.
