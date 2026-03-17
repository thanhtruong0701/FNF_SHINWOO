<template>
    <!-- Monitoring View With Camera -->
    <v-sheet id="monitoring-view-with-camera" color="primary4" width="100%" height="100%" tile v-resize="onResize">
        <v-container fluid class="pa-0 fill-height">
            <v-row dense align="stretch" justify="space-between">
                <v-col cols="12" class="py-0">
                    <v-sheet color="transparent" class="d-flex" width="100%" height="100%">
                        <v-card flat tile color="transparent">
                            <v-navigation-drawer color="primary4" class="overflow-y-hidden" dark permanent ref="navigationDrawer" :width="navigation.width" :height="newFormContainerHeight">
                                <template #prepend>
                                    <div class="px-2">
                                        <digital-clock size="small" />
                                    </div>
                                </template>
                                <template #default>
                                    <DxTreeList id="departmentTree"
                                                ref="departmentTree"
                                                keyExpr="PK"
                                                itemsExpr="children"
                                                dataStructure="tree"
                                                :height="newFormContainerHeight-60"
                                                :elementAttr="{ class: 'dxTreeListCustomColor'  }"
                                                :dataSource="treeView"
                                                :wordWrapEnabled="true"
                                                :showColumnHeaders="true"
                                                :allowColumnResizing="true"
                                                :columns="headers"
                                                :selection="{  allowSelectAll: false, mode: 'single'  }"
                                                :onSelectionChanged="openHistoryDialog">
                                        <template #buttonWithBadge="{ data }">
                                            <v-sheet color="transparent" class="d-flex align-center justify-center" width="85" height="50">
                                                <v-badge color="primary6" :content="renderBadgeNum(data.columnIndex)" offset-x="15" offset-y="15">
                                                    <v-tooltip top>
                                                        <template v-slot:activator="{ on, attrs }">
                                                            <div v-bind="attrs" v-on="on">
                                                                <v-btn icon small tile @click="renderClick(data.columnIndex)">
                                                                    <v-icon>{{ renderIconName(data.columnIndex) }}</v-icon>
                                                                </v-btn>
                                                            </div>
                                                        </template>
                                                        <span>{{$t(renderName(data.columnIndex))}}</span>
                                                    </v-tooltip>
                                                </v-badge>
                                            </v-sheet>
                                        </template>
                                    </DxTreeList>
                                </template>
                            </v-navigation-drawer>
                        </v-card>

                        <v-card flat tile color="transparent" :width="monitoringViewPanelWidth" :height="formContainerHeight">
                            <v-app-bar color="primary4" dark dense flat ref="appBar">
                                <v-btn-toggle active-class="primary6 white--text" dense light mandatory tile v-model="filterType" @change="displayPersons">
                                    <v-btn dense small tile value="all">
                                        <v-icon :color="filterType === 'all' ? 'white' : ''">mdi-account-supervisor-circle</v-icon>
                                        <span class="ml-2">{{$t('all')}}</span>
                                    </v-btn>
                                    <v-btn dense small tile value="employee">
                                        <v-icon :color="filterType === 'employee' ? 'white' : ''">mdi-account</v-icon>
                                        <span class="ml-2">{{$t('employee')}}</span>
                                    </v-btn>
                                    <v-btn dense small tile value="visitor">
                                        <v-icon :color="filterType === 'visitor' ? 'white' : ''">mdi-account-tie</v-icon>
                                        <span class="ml-2">{{$t('visitor')}}</span>
                                    </v-btn>
                                    <v-btn dense small tile value="guest">
                                        <v-icon :color="filterType === 'guest' ? 'white' : ''">mdi-face-recognition</v-icon>
                                        <span class="ml-2">{{$t('guest')}}</span>
                                    </v-btn>
                                </v-btn-toggle>
                                <v-spacer></v-spacer>
                                <v-btn icon @click="maximizeScreen">
                                    <v-icon>{{ !isMaximized ? 'mdi-window-maximize' : 'mdi-window-restore' }}</v-icon>
                                </v-btn>
                                <v-btn icon @click="openDoor">
                                    <v-icon>mdi-lock-open</v-icon>
                                </v-btn>
                            </v-app-bar>
                            <v-sheet color="transparent" ref="peopleWrapper" width="100%" :height="newFormContainerHeight-48" tile style="overflow-y: overlay">
                                <v-container fluid class="px-2 py-0">
                                    <v-row no-gutters align="center" justify="space-between">
                                        <v-col cols="12">
                                            <!-- Latest Person -->
                                            <v-row no-gutters align-content="stretch" justify="space-between">
                                                <v-card class="w-100">
                                                    <v-card-title class="text-h5 px-2 py-0" style="background-color:#47f545">
                                                        {{$t('latest_person')}}
                                                    </v-card-title>
                                                </v-card>
                                                <v-card outlined class="px-0 py-0 w-100" :height="heightLasted" color="#5c7891">
                                                    <v-row no-gutters>
                                                        <v-col cols="12" lg="4" v-for="(person, idx) in  latestList" :key="idx" class="px-1 py-1" >
                                                            <v-card  :class="person.TEMPERATURE >= 37 ? 'border-red' : ''" outlined :width="personCardWidth + personCardWidthPlus - 10">
                                                                <v-fade-transition>
                                                                <person-item-info :personItem="person" :showDate="true" :itemWidth="personCardWidth + personCardWidthPlus"  :max-width="personCardWidth + personCardWidthPlus"/>
                                                                </v-fade-transition>
                                                            </v-card>
                                                        </v-col>
                                                    </v-row>
                                                    
                                                </v-card>
                                            </v-row>

                                            <!-- Normal Temperature -->
                                            <v-row no-gutters align-content="stretch" justify="space-between">
                                                <v-card class="w-100 mt-2">
                                                    <v-card-title class="text-h5 px-2 py-0" style="background-color:#47f545">
                                                        {{$t('normal_temperature')}}
                                                    </v-card-title>
                                                </v-card>
                                                <v-card outlined class="px-0 py-0 w-100" :height="heightNormal" color="#5c7891">
                                                    <v-fade-transition>
                                                        <people-slide-group :showDate="true" :cardWidth="personCardWidth" iconColor="white" :people="normalPeopleDisplay" :row="2"></people-slide-group>
                                                    </v-fade-transition>
                                                </v-card>
                                            </v-row>
                                            <!-- High Temperature -->
                                            <v-row no-gutters align-content="stretch" justify="space-between" >
                                                <v-card class="w-100 mt-2">
                                                    <v-card-title class="text-h5 px-2 py-0  red lighten-1" >
                                                        <div class="mx-2"> {{$t('high_temperature')}}</div>
                                                        <v-menu v-model="datePickerMenu"
                                                            :close-on-content-click="false"
                                                            :nudge-right="40"
                                                            transition="scale-transition"
                                                            offset-y
                                                            min-width="auto">
                                                        <template v-slot:activator="{ on, attrs }">
                                                            <v-btn icon small tile color="white" v-on="on" v-bind="attrs">
                                                                <v-icon>mdi-calendar</v-icon>
                                                            </v-btn>
                                                        </template>
                                                        <v-date-picker no-title :color="currentTheme" :locale="curLang.CODE" v-model="selectedDate" @input="datePickerMenu = false" @change="updateDate"></v-date-picker>
                                                    </v-menu>
                                                    </v-card-title>
                                                </v-card>
                                                <v-card outlined class="px-0 py-0 w-100 mt-1" :height="heightHigh" color="#5c7891">
                                                    <v-fade-transition>
                                                        <people-slide-group :showDate="true" :cardWidth="personCardWidth" iconColor="white" :people="highTempPeopleDisplay"></people-slide-group>
                                                    </v-fade-transition>
                                                </v-card>
                                            </v-row>
                                        </v-col>
                                    </v-row>
                                </v-container>
                            </v-sheet>
                        </v-card>
                    </v-sheet>
                </v-col>
            </v-row>
            <history-dialog ref="historyDialog"
                            :myWH="windowHeight"
                            :orgPK="selectedOrg"
                            :userID="selectedUserID"
                            :companyList="[...companyList]" />
        </v-container>
    </v-sheet>
</template>

<script>
    import firebase from 'firebase/app';
    import 'firebase/database'
    import listToTree from "list-to-tree-lite";
    import { DxTreeList } from 'devextreme-vue/tree-list';
    import PeopleSlideGroup from "@/components/part/11/PeopleSlideGroup";

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            DigitalClock: () => import("@/components/part/11/DigitalClock"),
            PersonItemInfo: () => import("@/components/part/11/PersonItemInfo"),
            HistoryDialog: () => import("@/components/part/11/HistoryDialog"),
            DxTreeList,
            "people-slide-group": PeopleSlideGroup
        },

        asyncData({ env }) {
            return {
                dataBaseName: env.DB_DATABASE ? env.DB_DATABASE.toLowerCase().replace('.', '') : ''
            }
        },

        data: (vm) => ({
            drawer: true,
            isRendering: false,
            isIniting: false,
            treeView: [],
            treeType: 'all',
            companyList: [],
            isMaximized: false,
            latestPerson: null,
            latestList: [],
            latestList2: [],
            //visitorList: [],
            normalPeople: [],
            normalPeopleDisplay: [],
            highTempPeople: [],
            highTempPeopleDisplay: [],
            datePickerMenu: false,
            selectedDate: new Date().toISOString().substr(0, 10),
            firebaseConfig: {
                apiKey: "AIzaSyByNEnB3PEvtbcylSgPg5NJsIvdt5wsxSU",
                authDomain: "genuwin-visitor.firebaseapp.com",
                databaseURL: "https://genuwin-visitor-default-rtdb.asia-southeast1.firebasedatabase.app",
                projectId: "genuwin-visitor",
                storageBucket: "genuwin-visitor.appspot.com",
                messagingSenderId: "913999562097",
                appId: "1:913999562097:web:60b90328d8538d648422d0",
                measurementId: "G-JYCZG71RPK"
            },
            fireBaseDB: null,
            selectedOrg: "",
            selectedUserID: "",
            filterType: 'all',

            totalEmployee: 0,
            totalPcr: 0,
            totalWorkAtOffice: 0,
            totalWorkAtHome: 0,

            isLoading: false,

            navigation: {
                shown: false,
                width: 600,
                borderSize: 2
            },
            navigationWidth: 600,
            fullElement: 50,
            limitElement: 18,

            lastedLoadTree: null,
            limitLoadTree: 30, // 30s
        }),

        async created() {
            this.isRendering = true;
            this.isIniting = true;
            this.initFirebase();
            this.getCompanyList()
                .then((companyList) => {
                    this.companyList = [...companyList];
                })
                .catch((e) => {
                    console.log('getCompanyList error!')
                    console.log(e.message)
                })
                .finally(() => {
                    this.isRendering = false
                    this.isIniting = false
                })
            await this.getTotalEmployee();
            await this.getTotalPCR();
            await this.getTotalWFH();
        },

        mounted() {
            if (process.client) {
                this.setBorderWidth();
                this.setEvents();
                if (this.treeView.length) {
                    console.log("expand!")
                    console.log(this.treeView[0].PK)
                }

            }
        },

        beforeDestroy() {
            this.fireBaseDB.ref(`/visitors-${this.dataBaseName}`).off()
        },

        computed: {
            user() { return this.$store.getters["auth/user"] },
            itemHeight(){
                return 170;
            },
            heightLasted(){
                return this.itemHeight;
            },
            heightNormal(){
                return this.itemHeight * 2;
            },
            heightHigh(){
                return this.itemHeight;
            },
            empType() {
                if (this.user.TCO_COMPANY_PK === 1) {
                    return "01";
                } else if (this.user.TCO_COMPANY_PK === 73454) {
                    return "07";
                } else {
                    return "";
                }
            },
            maxItems() {
                if (this.$vuetify.breakpoint.xlOnly) {
                    return 3;
                } else {
                    return 2;
                }
            },
            newFormContainerHeight() {
                return this.isMaximized ? this.formContainerHeight + 35 : this.formContainerHeight;
            },
            firstBlockHeight() {
                return Math.floor((this.newFormContainerHeight * 65) / 100);
            },
            secondBlockHeight() {
                return Math.floor((this.newFormContainerHeight * 35) / 100);
            },
            formContainerWidth() {
                if (process.client) {
                    if (!this.isMaximized) {
                        const formWidth = Math.ceil(this.windowWidth - this._menuDrawerWidth)
                        return formWidth - 8
                    }
                    return this.windowWidth;
                }
                return 0
            },
            latestPersonWrapperHeight() {
                return Math.floor(((this.newFormContainerHeight - 48) * 30) / 100)
            },
            peopleWrapperWidth() {
                if (this.$vuetify.breakpoint.xlOnly) {
                    return Math.floor((this.formContainerWidth * 55) / 100);
                } else if (this.$vuetify.breakpoint.lgOnly) {
                    return Math.floor((this.formContainerWidth * 50) / 100);
                } else {
                    return Math.floor((this.formContainerWidth * 45) / 100);
                }
            },
            peopleWrapperWidthFullscreen() {
                if (this.$vuetify.breakpoint.xlOnly) {
                    return Math.floor((this.formContainerWidth * 62.5) / 100);
                } else if (this.$vuetify.breakpoint.lgOnly) {
                    return Math.floor((this.formContainerWidth * 55) / 100);
                } else {
                    return Math.floor((this.formContainerWidth * 45) / 100);
                }
            },
            personCardWidth() {
                return Math.floor( (this.isMaximized ? this.peopleWrapperWidthFullscreen : this.peopleWrapperWidth) / this.maxItems)
            },
            personCardWidthPlus() {
                if (this.$vuetify.breakpoint.xlOnly) {
                    return Math.floor(65*0.55*this.maxItems);
                } else if (this.$vuetify.breakpoint.lgOnly) {
                    return Math.floor(25*0.5*this.maxItems);
                } else {
                    return Math.floor(25*0.45*this.maxItems);
                }
            },
            totalAbsence() {
                if (this.totalEmployee > 0) {
                    const value = this.totalEmployee - this.totalWorkAtOffice - this.totalWorkAtHome;
                    return value ? value : 0
                }
                return 0
            },
            headers() {
                return [
                    { dataField: "NAME", caption: "" },
                    {
                        dataField: "QTY_ALL",
                        caption: "",
                        width: "90",
                        alignment: "center",
                        headerCellTemplate: "buttonWithBadge",
                        allowSorting: false
                    },
                    {
                        dataField: "QTY_PCR",
                        caption: "",
                        width: "90",
                        alignment: "center",
                        headerCellTemplate: "buttonWithBadge",
                        allowSorting: false
                    },
                    {
                        dataField: "QTY_ABS",
                        caption: "",
                        width: "90",
                        alignment: "center",
                        headerCellTemplate: "buttonWithBadge",
                        allowSorting: false
                    },
                    {
                        dataField: "QTY_WORK",
                        caption: "",
                        width: "90",
                        alignment: "center",
                        headerCellTemplate: "buttonWithBadge",
                        allowSorting: false
                    },
                    {
                        dataField: "QTY_WFH",
                        caption: "",
                        width: "90",
                        alignment: "center",
                        headerCellTemplate: "buttonWithBadge",
                        allowSorting: false
                    },
                ]
            },
            monitoringViewPanelWidth() {
                return Math.floor(this.formContainerWidth - this.navigationWidth)
            }
        },

        methods: {
            setBorderWidth() {
                let i = this.$refs.navigationDrawer.$el.querySelector(".v-navigation-drawer__border");
                i.style.width = this.navigation.borderSize + "px";
                i.style.cursor = "ew-resize";
                i.style.backgroundColor = "red";
            },

            setEvents() {
                const minSize = this.navigation.borderSize;
                const el = this.$refs.navigationDrawer.$el;
                const drawerBorder = el.querySelector(".v-navigation-drawer__border");
                const vm = this;
                const direction = el.classList.contains("v-navigation-drawer--right") ? "right" : "left";

                function resize(e) {
                    document.body.style.cursor = "ew-resize";
                    let f = direction === "right" ? document.body.scrollWidth - e.clientX : e.clientX;
                    if (f < 10) {
                        f = 10
                    }
                    vm.navigation.width = f;
                    vm.navigationWidth = f;
                }

                drawerBorder.addEventListener(
                    "mousedown",
                    (e) => {
                        if (e.offsetX < minSize) {
                            el.style.transition = "initial";
                            document.addEventListener("mousemove", resize, false);
                        }
                    },
                    false
                );

                document.addEventListener(
                    "mouseup",
                    () => {
                        el.style.transition = "";
                        this.navigation.width = el.style.width;
                        document.body.style.cursor = "";
                        document.removeEventListener("mousemove", resize, false);
                    },
                    false
                );
            },

            initFirebase() {
                // Init firebase with config
                if (!firebase.apps.length) {
                    firebase.initializeApp(this.firebaseConfig);
                } else {
                    firebase.app();
                }
                this.fireBaseDB = firebase.database()
                const self = this;
                this.fireBaseDB.ref(`/visitors-${this.dataBaseName}`).on('value', function (snapshot) {
                    //self.getLatestPerson(self.filterType);
                    self.getNormalAndHighFeverPeople(self.filterType);
                    self.getTotalWorkInOffice();

                    let currTime = new Date();
                    if (self.lastedLoadTree) {
                        let diffLoadTime = Math.abs(currTime - self.lastedLoadTree);
                        if (diffLoadTime / 1000 < self.limitLoadTree) return;
                    }

                    self.filterTree(self.treeType);
                });
            },

            async getCompanyList() {
                const dso = { type: "list", selpro: "SYS_SEL_LIST_COMPANY", para: [this.user.PK] };
                const result = await this._dsoCall(dso, "select", false);
                return result ? result : [];
            },

            async getOrgList(type = 'all') {

                const dso = { type: "list", selpro: "HR_SEL_1111000_ORG_EMP_LIST", para: [type, this.empType] };
                const result = await this._dsoCall(dso, "select", false);
                const orgArray = listToTree(result, {
                    idKey: "PK",
                    parentKey: "P_PK",
                    childrenKey: "children",
                });
                return orgArray ? orgArray : [];
            },

            async getTotalEmployee() {
                const dso = { type: "list", selpro: "HR_SEL_1111000_TOTAL_EMP", para: [null, this.empType, null] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalEmployee = result ? result[0].TOTAL : 0
            },

            async getTotalPCR() {
                const dso = { type: "list", selpro: "HR_SEL_1111000_TOTAL_PCR", para: [null, this.empType, null] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalPcr = result ? result[0].TOTAL : 0
            },

            async getTotalWorkInOffice() {
                const dso = { type: "list", selpro: "HR_SEL_1111000_TOTAL_WORK", para: ['ALL', this.empType, null] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalWorkAtOffice = result ? result[0].TOTAL : 0
            },

            async getTotalWFH() {
                const dso = { type: "list", selpro: "HR_SEL_1111000_TOTAL_WFH", para: [null, this.empType, null] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalWorkAtHome = result ? result[0].TOTAL : 0
            },

            async filterTree(type) {
                this.lastedLoadTree = new Date();
                try {
                    this.treeView = [];
                    this.isLoading = true
                    this.treeType = type;
                    const result = await this.getOrgList(type)
                    this.treeView = result ? [...result] : [];
                    if (this.treeView.length) {
                        this.$refs.departmentTree.instance.expandRow(this.treeView[0].PK)
                    }
                } catch (error) {
                    console.log("filterTree error:", error.message)
                } finally {
                    this.isLoading = false
                }
            },

            async updateDate(val) {
                await this.getNormalAndHighFeverPeople(this.filterType)
            },

            async getNormalAndHighFeverPeople(type = "all") {
                this.filterType = type;
                await this.getLatestPerson();
            },

            async getLatestPerson() {
                const dso = { type: "list", selpro: "HR_SEL_1111000_LATEST_NOCACHE" };
                const result = await this._dsoCall(dso, "select", false);
                let person = "";
                if (result && result.length > 0) {
                    this.latestList = [...result.slice(0,3)];
                    let tmpList  = [...result.slice(3)];
                    //this.latestList2 = [...result.slice(3,6)];
                    switch (this.filterType) {
                        case "all":
                            person = result.sort((a, b) => (a.WORK_TIME < b.WORK_TIME ? 1 : -1));
                            this.latestPerson = person?.length ? person[0] : null;
                            break;
                        case "employee":
                            person = result.find(x => x.TYPE === "employee");
                            this.latestPerson = person ? person : null;
                            break;
                        case "visitor":
                            person = result.find(x => x.TYPE === "visitor");
                            this.latestPerson = person ? person : null;
                            break;
                        case "guest":
                            person = result.find(x => x.TYPE === "guest");
                            this.latestPerson = person ? person : null;
                            break;
                        default:
                            break;
                    }

                    for(let i = tmpList.length-1; i>=0; i--) {
                        let q = tmpList[i];
                        let tempType = q["TEMPURATURE_TYPE"];
                        if (tempType.includes("normal")) {
                            let idx = this.normalPeople.findIndex(w => w["PK"] == q["PK"]);
                            if (idx < 0) this.normalPeople.unshift(q);
                        } else if (tempType.includes("fever")) {
                            let idx = this.highTempPeople.findIndex(w => w["PK"] == q["PK"]);
                            if (idx < 0) this.highTempPeople.unshift(q);
                        }
                    }
                    
                    //limitElement
                    if (this.normalPeople.length > this.fullElement) this.normalPeople.splice(-1);
                    if (this.highTempPeople.length > this.fullElement) this.highTempPeople.splice(-1);

                    this.displayPersons();
                }
            },

            displayPersons() {
                switch (this.filterType) {
                    case "all":
                        this.normalPeopleDisplay = [...this.normalPeople];
                        this.highTempPeopleDisplay = [...this.highTempPeople];
                        break;
                    case "employee":
                        this.normalPeopleDisplay = this.normalPeople.filter(q => q["TYPE"] == "employee");
                        this.highTempPeopleDisplay = this.highTempPeople.filter(q => q["TYPE"] == "employee");
                        break;
                    case "visitor":
                        this.normalPeopleDisplay = this.normalPeople.filter(q => q["TYPE"] == "visitor");
                        this.highTempPeopleDisplay = this.highTempPeople.filter(q => q["TYPE"] == "visitor");
                        break;
                    case "guest":
                        this.normalPeopleDisplay = this.normalPeople.filter(q => q["TYPE"] == "guest");
                        this.highTempPeopleDisplay = this.highTempPeople.filter(q => q["TYPE"] == "guest");
                        break;
                    default:
                        break;
                }

                //limitElement
                if (this.normalPeopleDisplay.length > this.limitElement) this.normalPeopleDisplay = this.normalPeopleDisplay.slice(0, this.limitElement);
                if (this.highTempPeopleDisplay.length > this.limitElement) this.highTempPeopleDisplay = this.highTempPeopleDisplay.slice(0, this.limitElement);
            },

            maximizeScreen() {
                this.isMaximized = !this.isMaximized;
                if (this.isMaximized) {
                    this.$nuxt.$emit('changeLayout', 'monitoring')
                    this.$store.dispatch("auth/updateMenuDrawerWidth", 0);
                } else {
                    this.$nuxt.$emit('changeLayout', 'default')
                    this.$store.dispatch("auth/updateMenuDrawerWidth", 300);
                }
            },

            openHistoryDialog({ selectedRowsData }) {
                this.$refs.historyDialog.dialogIsShow = true;
                if (!selectedRowsData[0].EMP_ID) {
                    this.selectedOrg = selectedRowsData[0].PK;
                    this.selectedUserID = "";
                } else {
                    this.selectedOrg = "";
                    this.selectedUserID = selectedRowsData[0].ID_NUM;
                }
                this.$refs.historyDialog.dialogIsShow = true;
            },

            openDoor() {
                /* this.$axios.$post("dso/writertdb", {
                  node: "doors",
                  para: {
                    "terminal_id": 999
                  }
                })
                .then((result) => {
                  console.log("result!")
                  console.log(result)
                })
                .catch((e) => {
                  console.log("catch!")
                  console.log(e.message)
                }) */
            },

            renderIconName(index) {
                switch (index) {
                    case 1:
                        return 'mdi-account-group';
                    case 2:
                        return 'mdi-test-tube';
                    case 3:
                        return 'mdi-account-off';
                    case 4:
                        return 'mdi-office-building-marker-outline';
                    case 5:
                        return 'mdi-home';
                    default:
                        break;
                }
            },

            renderBadgeNum(index) {
                switch (index) {
                    case 1:
                        return this.totalEmployee ? this.totalEmployee : '0';
                    case 2:
                        return this.totalPcr ? this.totalPcr : '0';
                    case 3:
                        return this.totalAbsence ? this.totalAbsence : '0';
                    case 4:
                        return this.totalWorkAtOffice ? this.totalWorkAtOffice : '0';
                    case 5:
                        return this.totalWorkAtHome ? this.totalWorkAtHome : '0';
                    default:
                        break;
                }
            },

            renderClick(index) {
                switch (index) {
                    case 1:
                        return this.filterTree("all");
                    case 2:
                        return this.filterTree("pcr");
                    case 3:
                        return this.filterTree("absence");
                    case 4:
                        return this.filterTree("office");
                    case 5:
                        return this.filterTree("home");
                    default:
                        break;
                }
            },
            renderName(index) {
                switch (index) {
                    case 1:
                        return "all";
                    case 2:
                        return "pcr";
                    case 3:
                        return "absence";
                    case 4:
                        return "office";
                    case 5:
                        return "home";
                    default:
                        break;
                }
            }
        }
    }
</script>