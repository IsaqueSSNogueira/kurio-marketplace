import { defineConfig, devices } from "@playwright/test";


export default defineConfig({

    testDir: "./tests",

    fullyParallel: false,

    workers: 1,

    retries: 0,

    timeout: 30000,

    reporter: [

        ["list"],

        ["html", { open: "never" }]

    ],

    use: {

        baseURL: "http://localhost:5173",

        trace: "retain-on-failure",

        screenshot: "only-on-failure",

        video: "retain-on-failure"

    },

    projects: [

        {

            name: "desktop",

            use: {

                ...devices["Desktop Chrome"],

                viewport: {
                    width: 1440,
                    height: 900
                }

            }

        },

        {

            name: "mobile",

            use: {

                ...devices["Pixel 7"],

                viewport: {
                    width: 390,
                    height: 844
                }

            }

        }

    ],

    webServer: {

        command: "npm run dev",

        url: "http://localhost:5173",

        reuseExistingServer: true,

        timeout: 60000

    }

});