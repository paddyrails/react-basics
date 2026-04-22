import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./pages/RootLayout";
import HomePage from "./pages/HomePage";
import EventsLayout from "./pages/EventsLayout";
import EventsPage, { loader as eventsLoader } from "./pages/EventsPage";
import EventDetailPage, {
  loader as eventDetailLoader,
  action as deleteEventAction,
} from "./pages/EventDetailPage";
import NewEventPage from "./pages/NewEventPage";
import EditEventPage from "./pages/EditEventPage";
import ErrorPage from "./pages/ErrorPage";
import { action as newOrEditEventAction } from "./components/EventForm";
import NewsLetterPage, {
  action as newsletterAction,
} from "./pages/NewsLetterPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "events",
        Component: EventsLayout,
        children: [
          { index: true, Component: EventsPage, loader: eventsLoader },
          {
            path: ":eventId",
            id: "event-detail",
            Component: EventDetailPage,
            loader: eventDetailLoader,
            action: deleteEventAction,
            children: [
              {
                path: "edit",
                Component: EditEventPage,
                action: newOrEditEventAction,
              },
            ],
          },
          {
            path: "new",
            Component: NewEventPage,
            action: newOrEditEventAction,
          },
        ],
      },
    ],
  },
  {
    path: "newsletter",
    Component: NewsLetterPage,
    action: newsletterAction,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
