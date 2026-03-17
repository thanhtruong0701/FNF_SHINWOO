<template>
    <!-- Monitoring View Without Camera -->
    <BaseWrapper>
        <v-container fluid class="py-0" v-resize="onResize">
            <v-row no-gutters align-content="stretch" justify="space-between">
                <!-- Digital Clock -->
                <v-col cols="12">
                    <div class="d-flex align-center justify-space-between">
                        <digital-clock size="small" textColor="black" />
                        <v-spacer></v-spacer>
                        <BaseSelect :label="$t('org')" v-model="selectedOrg" :lstData="orgList" item-value="PK" item-text="TEXT" />
                        <BaseButton btn_type="icon" icon_type="popup" :btn_text="$t('popup')" @onclick="openOrgTree" />
                        <v-spacer></v-spacer>
                        <BaseSelect :label="$t('location')" v-model="selectedEmpType" :lstData="empTypeList" item-value="CODE" item-text="CODE_NM" :text_all="$t('select_all')" />
                        <v-spacer></v-spacer>
                        <BaseSelect :label="$t('factory')" v-model="selectedFactory" :lstData="factoryList" item-value="PK" item-text="TEXT" :text_all="$t('all')" />
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="loadData" />
                        <v-spacer></v-spacer>
                        <v-btn color="primary6" icon @click="maximizeScreen">
                            <v-icon>{{ !isMaximized ? 'mdi-window-maximize' : 'mdi-window-restore' }}</v-icon>
                        </v-btn>
                    </div>
                </v-col>
                <!-- Dashboard Item -->
                <v-col cols="12">
                    <v-container fluid class="pa-0">
                        <v-row dense align="stretch" justify="space-between">
                            <v-col>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <v-btn block dark depressed color="success" x-large v-on="on" @click="openHistoryDialog('office')">
                                            <span class="font-weight-bold text-h4">{{ totalWorkAtOffice }}</span>
                                            <v-spacer></v-spacer>
                                            <v-icon large right>mdi-office-building-marker-outline</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("total_employee_at_office") }}</span>
                                </v-tooltip>
                            </v-col>
                            <v-col>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <v-btn block dark depressed color="error" x-large v-on="on" @click="openHistoryDialog('absence')">
                                            <span class="font-weight-bold text-h4">{{ totalAbsence }}</span>
                                            <v-spacer></v-spacer>
                                            <v-icon large right>mdi-account-off</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("total_absent_employee") }}</span>
                                </v-tooltip>
                            </v-col>
                            <v-col>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <v-btn block dark depressed color="deep-purple" x-large v-on="on" @click="openHistoryDialog('home')">
                                            <span class="font-weight-bold text-h4">{{ totalWorkAtHome }}</span>
                                            <v-spacer></v-spacer>
                                            <v-icon large right>mdi-home</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("total_employee_work_home") }}</span>
                                </v-tooltip>
                            </v-col>
                            <v-col>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <v-btn block dark depressed color="info" x-large v-on="on" @click="openHistoryDialog('total')">
                                            <span class="font-weight-bold text-h4">{{ totalEmployee }}</span>
                                            <v-spacer></v-spacer>
                                            <v-icon large right>mdi-account-group</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("total_employee_of_company") }}</span>
                                </v-tooltip>
                            </v-col>
                            <v-col>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <v-btn block dark depressed color="yellow darken-2" x-large v-on="on" @click="openHistoryDialog('visitor')">
                                            <span class="font-weight-bold text-h4">{{ totalVisitor }}</span>
                                            <v-spacer></v-spacer>
                                            <v-icon large right>mdi-account-tie</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("total_visitor") }}</span>
                                </v-tooltip>
                            </v-col>
                            <v-col>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <v-btn block dark depressed color="orange darken-1" x-large v-on="on" @click="openHistoryDialog('guest')">
                                            <span class="font-weight-bold text-h4">{{ totalGuest }}</span>
                                            <v-spacer></v-spacer>
                                            <v-icon large right>mdi-account-cancel</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("total_guest") }}</span>
                                </v-tooltip>
                            </v-col>
                            <v-col>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <v-btn block dark depressed color="success darken-1" x-large v-on="on" @click="openHistoryDialog('covid')">
                                            <span class="font-weight-bold text-h4">{{ totalCovid }}</span>
                                            <v-spacer></v-spacer>
                                            <v-icon large right>mdi-test-tube</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("covid_status") }}</span>
                                </v-tooltip>
                            </v-col>
                        </v-row>
                    </v-container>
                </v-col>
                <!-- People List -->
                <v-col cols="12">
                    <v-container fluid class="pa-0">
                        <!-- Latest People -->
                        <!-- {{formContainerWidth}} - {{peopleWrapperWidth}} - {{personCardWidth}} - {{maxItems}} -->
                        <v-chip color="success" class="my-1" dark label ripple small>{{$t('latest_people')}}</v-chip>
                        <v-sheet color="transparent" width="100%" height="130" v-if="!latestPeople.length"></v-sheet>
                        <v-row no-gutters align-content="stretch" justify="start" v-else>
                            <!-- <v-sheet color="transparent" width="52" v-if="latestPeople.length <= maxItems"></v-sheet>
                            <people-slide-group :cardWidth="personCardWidth" :people="latestPeople"></people-slide-group>
                            <v-sheet color="transparent" width="52" v-if="latestPeople.length <= maxItems"></v-sheet> -->
                            <v-col cols="12" xl="2" lg="3" v-for="(person, idx) in  latestList" :key="idx" class="px-1 py-1" >
                                <v-card  :class="person.TEMPERATURE >= 37 ? 'border-red' : ''" outlined :width="personCardWidth + personCardWidthPlus - 10">
                                    <v-fade-transition>
                                    <person-item-info :personItem="person" :showDate="true" :itemWidth="personCardWidth + personCardWidthPlus"  :max-width="personCardWidth + personCardWidthPlus"/>
                                    </v-fade-transition>
                                </v-card>
                            </v-col>
                        </v-row>
                        <!-- High Temperature -->
                        <v-sheet class="d-flex align-center">
                            <v-chip color="red lighten-1" class="mt-1" dark label ripple small>{{$t('high_temperature')}}</v-chip>
                            <span class="ml-2 text-h6">({{ totalHighTemp }}/{{ totalWorkAtOffice }})</span>
                        </v-sheet>
                        <v-sheet color="transparent" width="100%" height="130" v-if="!highTempPeople.length"></v-sheet>
                        <v-row no-gutters align-content="stretch" justify="start" v-else>
                            <v-sheet color="transparent" width="52" v-if="highTempPeople.length <= maxItems"></v-sheet>
                            <people-slide-group :cardWidth="personCardWidth" :page="feverPage" :people="highTempPeople" @updatePage="feverPage = $event"></people-slide-group>
                            <v-sheet color="transparent" width="52" v-if="highTempPeople.length <= maxItems"></v-sheet>
                        </v-row>
                        <!-- Normal Temperature -->
                        <v-sheet class="d-flex align-center">
                            <v-chip color="success" class="my-1" dark label ripple small>{{$t('normal_temperature')}}</v-chip>
                            <span class="ml-2 text-h6">({{ totalNormalTemp }}/{{ totalWorkAtOffice }})</span>
                        </v-sheet>
                        <v-sheet color="transparent" width="100%" height="130" v-if="!normalPeople.length"></v-sheet>
                        <v-row no-gutters align-content="stretch" justify="start" v-else>
                            <v-sheet color="transparent" width="52" v-if="normalPeople.length <= maxItems"></v-sheet>
                            <people-slide-group :cardWidth="personCardWidth" :page="normalPage" :people="normalPeople" @updatePage="normalPage = $event"></people-slide-group>
                            <v-sheet color="transparent" width="52" v-if="normalPeople.length <= maxItems"></v-sheet>
                        </v-row>
                    </v-container>
                </v-col>
            </v-row>
            <history-dialog-2 :myWH="windowHeight"
                              :dataList="{...historyDialogDataList}"
                              :type="selectedType"
                              :org="selectedOrg"
                              :empType="selectedEmpType"
                              :factory="selectedFactory"
                              v-if="historyDialogIsShow"
                              @closeDialog="historyDialogIsShow = false" />
            <org-tree ref="orgTree" :formHeight="formContainerHeight" @onCallBack="onCallBackOrgTree" />
        </v-container>
    </BaseWrapper>
</template>

<script>
    import firebase from 'firebase/app';
    import 'firebase/database';
    export default {
        layout: 'default',
        middleware: 'user',
        components: {
            DigitalClock: () => import("@/components/part/11/DigitalClock"),
            PeopleSlideGroup: () => import("@/components/part/11/PeopleSlideGroup"),
            PersonItemInfo: () => import("@/components/part/11/PersonItemInfo"),
            HistoryDialog2: () => import("@/components/part/11/HistoryDialog2"),
            OrgTree: () => import("@/components/part/11/OrgTree"),
        },

        asyncData({ env }) {
            return {
                dataBaseName: env.DB_DATABASE ? env.DB_DATABASE.toLowerCase().replace('.', '') : ''
            }
        },

        data: (vm) => ({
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
            orgList: [],
            selectedOrg: '',
            factoryList: [],
            selectedFactory: '',
            empTypeList: [],
            selectedEmpType: "",
            latestPeople: [],
            normalPeople: [],
            highTempPeople: [],
            totalEmployee: 0,
            totalWorkAtOffice: 0,
            totalWorkAtHome: 0,
            totalVisitor: 0,
            totalGuest: 0,
            totalCovid: 0,
            totalNormalTemp: 0,
            totalHighTemp: 0,
            historyDialogIsShow: false,
            selectedType: '',
            normalPage: 1,
            feverPage: 1,
            isMaximized: false,
            workGroupList: [],
            latestList:[],
        }),

        async created() {
            await this.getDataList().then(async ({ orgList, factoryList, empTypeList, workGroupList }) => {
                this.orgList = orgList;
                this.factoryList = factoryList;
                this.empTypeList = empTypeList;
                this.workGroupList = workGroupList;

                if (this.user.TCO_COMPANY_PK === 73454) {
                    this.selectedEmpType = "07"
                } else if (this.user.TCO_COMPANY_PK === 1) {
                    this.selectedEmpType = "01"
                } else {
                    this.selectedEmpType = "";
                }

                this.initFirebase();
                await this.getTotalEmployee();
                await this.getTotalWFH();
            });
        },

        beforeDestroy() {
            this.fireBaseDB.ref(`/visitors-${this.dataBaseName}`).off()
        },

        computed: {
            user() { return this.$store.getters["auth/user"] },
            formContainerWidth() {
                if (process.client) {
                    var windowWidth = window.innerWidth;
                    const formWidth = Math.floor(windowWidth - this._menuDrawerWidth)
                    return Math.floor(formWidth - 8);
                }
                return 0
            },
            peopleWrapperWidth() {
                return Math.floor(this.formContainerWidth - 24 - 8 - (52 * 2))
            },
            personCardWidth() {
                return Math.floor((this.peopleWrapperWidth - (8 * this.maxItems)) / this.maxItems)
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
            maxItems() {
                if (this.$vuetify.breakpoint.xlOnly) {
                    if (this._menuDrawerWidth === 0) {
                        return 6;
                    }
                    return 5;
                } else {
                    if (this._menuDrawerWidth === 0) {
                        return 4;
                    }
                    return 2.5;
                }
            },
            totalAbsence() {
                if (this.totalEmployee > 0) {
                    const value = this.totalEmployee - this.totalWorkAtOffice - this.totalWorkAtHome;
                    return value > 0 ? value : 0
                }
                return 0
            },
            historyDialogDataList() {
                return {
                    org: [...this.orgList],
                    workGroup: [...this.workGroupList]
                }
            }
        },

        watch: {
            normalPage: {
                immediate: false,
                handler(val) {
                    if (val) {
                        this.getNormalList(val)
                    }
                }
            },
            feverPage: {
                immediate: false,
                handler(val) {
                    if (val) {
                        this.getFeverList(val)
                    }
                }
            }
        },

        methods: {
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
                    self.getTotalWorkInOffice();
                    self.getTotalVisitor();
                    self.getTotalGuest();
                    self.getTotalCovid();
                    self.getTotalNormalHighTemp();
                    self.getLatestList();
                    self.getNormalList(1);
                    self.getFeverList(1);
                });
            },

            async getDataList() {
                const orgList = await this._getOrgByUser(this.user.PK);
                const factoryList = await this._getAllFactory(this.user.PK);
                const empTypeList = [...await this._getDataList("HR_SEL_1111011_EMP_TYPE")];
                const workGroupList = [...await this._getWorkGroup(this.user.TCO_COMPANY_PK)];
                return {
                    orgList: orgList,
                    factoryList: factoryList,
                    empTypeList: empTypeList,
                    workGroupList: workGroupList
                }
            },

            async getLatestList() {
                const dso = { type: "list", selpro: "HR_SEL_1111011_LNH_LST_NOCACHE", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory, 1, "L"] };
                const result = await this._dsoCall(dso, "select", false);
                this.latestPeople = result ? [...result] : []
                if (result && result.length > 0) {
                    var x = screen.width;
                    if (x >=1904 ) {
                        this.latestList = [...result.slice(0,6)];
                    }else{
                        this.latestList = [...result.slice(0,4)];
                    }
                    
                }
            },

            async getNormalList(pageNum) {
                const dso = { type: "list", selpro: "HR_SEL_1111011_LNH_LST_NOCACHE", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory, pageNum, "N"] };
                const result = await this._dsoCall(dso, "select", false);
                this.normalPeople = result ? [...result] : []
            },

            async getFeverList(pageNum) {
                const dso = { type: "list", selpro: "HR_SEL_1111011_LNH_LST_NOCACHE", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory, pageNum, "H"] };
                const result = await this._dsoCall(dso, "select", false);
                this.highTempPeople = result ? [...result] : []
            },

            async getTotalEmployee() {
                const dso = { type: "list", selpro: "HR_SEL_1111011_TOTAL_EMP", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalEmployee = result ? result[0].TOTAL : 0
            },

            async getTotalWorkInOffice() {
                const dso = { type: "list", selpro: "HR_SEL_1111011_TOTAL_WORK_v2", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalWorkAtOffice = result ? result[0].TOTAL : 0
            },

            async getTotalWFH() {
                const dso = { type: "list", selpro: "HR_SEL_1111011_TOTAL_WFH", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalWorkAtHome = result ? result[0].TOTAL : 0
            },

            async getTotalVisitor() {
                const dso = { type: "list", selpro: "HR_SEL_1111011_T_VIS_NOCACHE", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalVisitor = result ? result[0].TOTAL : 0
            },

            async getTotalGuest() {
                const dso = { type: "list", selpro: "HR_SEL_1111011_T_GUEST_NOCACHE", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalGuest = result ? result[0].TOTAL : 0
            },

            async getTotalCovid() {
                const dso = { type: "list", selpro: "HR_SEL_1111011_TOTALCV_NOCACHE", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalCovid = result ? result[0].TOTAL : 0
            },

            async getTotalNormalHighTemp() {
                const dso = { type: "list", selpro: "HR_SEL_1111011_TNF_NOCACHE", para: [this.selectedOrg, this.selectedEmpType, this.selectedFactory] };
                const result = await this._dsoCall(dso, "select", false);
                this.totalNormalTemp = result ? result[0].T_NORMAL : 0;
                this.totalHighTemp = result ? result[0].T_FEVER : 0;
            },

            openHistoryDialog(type) {
                this.historyDialogIsShow = true
                this.selectedType = type
            },

            maximizeScreen() {
                this.isMaximized = !this.isMaximized;
                if (this.isMaximized) {
                    this.$nuxt.$emit('changeLayout', 'monitoring')
                } else {
                    this.$nuxt.$emit('changeLayout', 'default')
                }
            },

            async loadData() {
                await this.getTotalEmployee();
                await this.getTotalWorkInOffice();
                await this.getTotalWFH();
                await this.getTotalVisitor();
                await this.getTotalGuest();
                await this.getTotalCovid();

                await this.getTotalNormalHighTemp();

                await this.getLatestList();
                await this.getNormalList(1);
                await this.getFeverList(1);
            },

            openOrgTree() {
                this.$refs.orgTree.dialogIsShow = true;
            },

            onCallBackOrgTree({ PK, ORG_NM }) {
                this.selectedOrg = PK.toString();
            }
        }
    }
</script>