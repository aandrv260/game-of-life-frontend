# Set up

## Set up backend first

Go to the backend repo and follow the instructions there.

## Install deps

```sh
npm install
```

## Run dev server

```sh
ng serve
```

# UI structure

## Header

You can see current generation of cells as well as have controls to stop/start/reset game.

## Settings

You can adjust the following config for the game

- Speed
- Grid rows
- Grid cols

When the app starts, it looks for guestId in localStorage. If it does not find it, it sends a request to the backend to create a guest document in the DB to be able to associate this browser with a guest that has settings.

## Grid

For the sake of simplicity and because I'm not able to take more time for this project because I passed my target for max 12h already, I decided to make the grid be finite with certain amount of rows and columns that are configurable in the settings.

Additonally, I decided to stick with DOM nodes for rendering. Although, it's ok for now, if this project was to expand, the right solution would be to draw canvas manually to not have to update so many DOM nodes on every interval tick.

This is also the reason why I decided to write minimal tests for this demo and focus on the overall architecture and scalability of the app.

Even though I didn't implement those two, I built an architecture which easily accomodates changes related to those.

# Project structure

The project is driven by the domain. In `src/` you can see that folders are structured by domain and shared folder. This allows for easier scaling of the project, less coupling, and much better separation of concerns.

There are 2 main injectables I used across modules.

**API clients:**
Their single responsibility is to talk to the backend service and translate the contract with backend (JSON response) into a frontend domain object that components and services will work with.

This achieves two things. First, we separate concerns and isolate the logic for talking to backend in one class. Second, this decouples the persistence from UI and business logic.

**Services:**
All business logic goes here. They know nothing about HTTP or localStorage. They do their thing only - business/game rules and/or global state management.

## Auth

Here goes everything related to guest persistence and global state related to the guest.

## Game

Here we have the core game rules which are a pure injectable class that can even be used outside of Angular if we anted to because it's methods are pure TS. The only Angular-related thing is `@Injectable()` which outside of Angular context can easily be removed without braking any core logic.

Here we also have models and the board-service. This service is used so components can share global state between each other without tight coupling. It is responsible for controlling the game state.

Here we also have the `Grid` component. If later I was to switch to Canvas for rendering, the BoardService woudldn't be touched as the UI-specific rendering logic is encapsulated into the Grid component and Canvas is a pure UI concern.

## Layout

Here I put the components related to the header.

## Settings

All components related to settings are here.

I decided to encapsulate logic related to settings in a SettingsService so not all components in the app directly know about the GuestService.

Yes, guests are stored in the GuestService but I believe this gives more predictability and it's easier to scale settings later as a separate feature if needed.

## Shared

All types, utils, validators, ui composables, etc that are shared across multiple modules/features are put here.
