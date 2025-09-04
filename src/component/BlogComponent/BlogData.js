import Images from "../../utilties/Image";

export const data = [{
        title: "Libraries and tools you should consider for your next React Native app [&apos;] State Management",
        img: Images.blog1,
        header1: "Introduction",
        content1: "Continuing our series of episodes (posts) on leveraging the eco-system of React Native to build the mobile application we are discussing in this article statement management aspects.",
        header2: "What is State?",
        content2: " Before we dig more into state details lets first understand what is a state and why you need them at all in your app. In an application, state is the interface between your data from any kind of backend or local change and the representation of this data with UI-elements in the frontend. State is able to keep the data of different components in sync because each state update will rerender all relevant components. State can be a medium to communicate between different components as well.",
        header3: "State Management",
        content3: " Usually, any professional application contains multiple components. If your application is big, managing state across the multiple components in large numbers is the most complex thing you should plan carefully.",
        header4: "Context API",
        content4: "The Context API was added to React in version 16.3.0 earlier this year. The Context API React provides an internal solution for passing state to where it is needed and avoids the possibility of prop drilling.",
        header5: "Unstated",
        content5: " Unstated by Jamie Kyle is a state management library that uses the Context API internally. Unstated is designed to build on top of the patterns already set out by React components and context.",
},
{
        title: "Libraries and tools you should consider for your next React Native app [&apos;] State Management",
        img: Images.part1,
        header1: "Introduction",
        content1: "React Native is more than a simple framework for developing a cross-platform mobile application. It is actually a full eco-system for your mobile application development project backed by a very big and happening community. The big advantage of this is there are multiple useful libraries and tools are available to increase your productivity and make the app more robust. In this article, we are going to discuss some of the very important Libraries and tools you should consider for your next React Native application.",
        header2: "Project Setup and Development Environment",
        content2: "On the official site of React Native, you will see two recommendations for setting up your project namely Expo CLI and React CLI. The pros and cons of both are mentioned below.",
        header3: "EXPO CLI",
        content3: "Expo is a good choice if you want to get started quickly with fewer hurdles and you don’t have previous experience in setting up a mobile development environment. Quick installation and distribution of the app.I would recommend it if you want to show a quick POC or demo.The downside of the Expo is it takes more space on your mobile. Approx 20-25 MB extra space on your device.Obviously this is good for beginners or quick setup and never recommended for the long term and production-grade application project.The biggest disadvantage is you can not write native code. Many times you need to write some part in native application languages like Swift or Kotlin and this is not supported by EXP CLI. You need to eject and reset expo config and which is a tedious task.",
        header4: "React Native CLI",
        content4: "It is a bit difficult to set up a development environment using React Native CLI as you need to install a couple of IDE and simulator typical for mobile app development namely Andriod studio, X code etc., Some experience in setting up mobile app development helps or you need support from the bit experience developer. With React Native CLI is easy to add Native code for Andriod or iOS-specific platform. Obviously it is thing setup and saves space on your device compare to Expo CLI Distribution and Installation with React Native CLI are a bit complex.The biggest downside is you must have mac machine for iOS Development. This is particularly costly if you are not using an apple machine.We will continue our discussion in the next episode of this series of articles."
}]
