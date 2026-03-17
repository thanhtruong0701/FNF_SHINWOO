<template>
    <v-container fluid class="px-1 pt-1">
        <v-row align="stretch">
            <v-col cols="12" lg="4">
                <v-card style="height: 100% !important; width: 100% !important" v-resize="onResize">
                    <v-row class="mx-1 my-2">
                        <v-col cols="12" lg="6" class="px-1 py-1">
                            <BaseSelect :outlined="true"
                                        item-value="PK"
                                        item-text="TEXT"
                                        :label="$t('company')"
                                        :lstData="companyList"
                                        v-model="selectedCompany">
                            </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 py-1">
                            <v-row class="px-3">
                                <v-col cols="12" lg="6" class="px-1 py-1"></v-col>
                                <v-col cols="12" lg="3" class="px-1 py-1">
                                    <v-badge offset-x='70' color="green" :content="$t('auto_load')" style="font-size: 0.35rem">
                                        <v-checkbox v-model="selectedAutoLoad" color="red darken-3" true-value="Y" false-value="N" hide-details class='my-0 py-0 px-4'></v-checkbox>
                                    </v-badge>
                                </v-col>
                                <v-col cols="12" lg="3" class="px-1 py-1">
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <div v-bind="attrs" v-on="on">
                                                <v-btn color="blue" small inset hide-details class="subtitle-1 white--text py-1" @click="onSearch2()">
                                                    <v-icon>mdi-magnify </v-icon>
                                                </v-btn>
                                            </div>
                                        </template>
                                        <span>{{$t('search')}}</span>
                                    </v-tooltip>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row class="mx-1 my-2">
                        <BaseGridView ref='idGridWG' :headertype="1"
                                      :editable="true" :multiselect='true'
                                      :height="limitHeight"
                                      :header="header1" :autocheckbox='false'
                                      :selectionmode="'checkbox'">
                        </BaseGridView>
                    </v-row>

                </v-card>
            </v-col>
            <v-col cols="12" lg="8">
                <v-card style="height: 100% !important; width: 100% !important">
                    <v-row class="mx-1 my-2 py-1" align="center" justify="center">
                        <v-col cols="12" lg="11" class="px-1 py-1"></v-col>
                        <v-col cols="12" lg="1" class="px-1 py-1">
                            <v-btn small raised color='primary' align="right">
                                <v-icon medium @click="onClear">mdi-eraser</v-icon>
                            </v-btn>
                        </v-col>
                    </v-row>

                    <v-row class="mx-1 my-2">
                        <BaseGridView ref='idGridDetail' :headertype="1"
                                      :editable="false" :multiselect='true'
                                      :height="limitHeight2"
                                      :header="header2"
                                      :rowsheight="150"  @cellClick="cellClick" :autocheckbox='false'
                                      :selectionmode="'singlecell'">
                        </BaseGridView>
                    </v-row>

                </v-card>
            </v-col>
        </v-row>

        <v-dialog v-model="img_dialog" max-width="600">
            <v-card>
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("view_image") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="img_dialog = false" />
                </v-card-title>
                <v-container fluid>
                    <v-row no-gutters align="center" justify="center">
                        <img :src="img_dialog_url" height="300" />
                    </v-row>
                </v-container>
            </v-card>
        </v-dialog>

    </v-container>
</template>
<script>
    import firebase from 'firebase/app';
    import 'firebase/database';

    export default {
        layout: 'default',
        middleware: 'user',

        components: {         
        },
        asyncData({ env }) {
            return {
                dataBaseName: env.DB_DATABASE ? env.DB_DATABASE.toLowerCase().replace('.', '') : ''
            }
        },
        data: () => ({
            actionProcess: '',
            companyList: [],
            selectedCompany: 'ALL',
            selectedAutoLoad: 'Y',
            header1: [],
            header2: [],
            interval: null,
            intervalTime: 30,
            maxPK: null,
            img_dialog: false,
            img_dialog_url: "",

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
        }),

        async created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            await this.getCompanyList();
            this.onSetInterval();
            this.initFirebase();
        },


        beforeDestroy() {
            this.onClearInterval();
        },




        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 200 },
            limitHeight2() { return this.windowHeight - 200 },
           
        },

        watch:
        {
            selectedAutoLoad(value) {
                if (value === "Y") {
                    this.intervalTime = 0;
                    this.onSetInterval();
                } else {
                    this.intervalTime = 0;
                    this.onClearInterval();
                }
            },
            selectedCompany(value) {
                if (value) {
                    this.onSearch2();
                }
            },
        },


        mounted() {
            this.createHeader();
            this.prepareCommonData();
        },

        methods:
        {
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
                    self.onSearch2();
                });
            },
            async onProcessConfirm(action) {

                this.actionProcess = action;

                let promise = Swal.fire({
                    icon: 'question',
                    title: this.$t('do_you_want_to' + '_' + action.toLowerCase()),
                    showCancelButton: true,
                    confirmButtonText: this.$t("yes"),
                    cancelButtonText: this.$t("no")
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.onProcess();
                    }
                });

                await promise;
            },

            async prepareCommonData() {
            },
            async getCompanyList() {
                const dso = {
                    type: 'list',
                    selpro: 'SYS_SEL_LIST_COMPANY',
                    para: [this.user.PK]
                }
                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    this.companyList = result;
                } else {
                    this.companyList = []
                }
            },
            createHeader() {

                this.header1 =
                    [
                        { title: this.$t("code"), field: "TERMINAL_CODE", editable: false, type: "", cellclassname: this.cellClassName },
                        { title: this.$t("code_name"), field: "TERMINAL_NAME", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                        { title: this.$t("id"), field: "TERMINAL_ID", editable: false, type: "", cellclassname: this.cellClassName },
                        { title: this.$t("terminal_ip"), field: "TERMINAL_IP", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: this.$t("terminal_verson"), field: "TERMINAL_VERSION", editable: false, type: "", width: 250, cellclassname: this.cellClassName },
                        { title: this.$t("users"), field: "USERS_COUNT", editable: false, type: "", cellclassname: this.cellClassName },
                        { title: this.$t("last_time_online"), field: "LAST_TIME_ONLINE", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    ];
                //_MAXPK
                this.header2 = [
                    { title: this.$t("terminal_id"), field: "TERMINAL_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("date"), field: "DATE", editable: false, type: "date", width: 90, cellclassname: this.cellClassName },
                    { title: this.$t("time"), field: "TIME", editable: false, type: "", width: 80, cellclassname: this.cellClassName },
                    { title: this.$t("temper"), field: "TEMPERATURE", editable: false, type: "", width: 80, cellclassname: this.cellClassName },
                    { title: this.$t("image"), field: "IMAGE", editable: false, type: "imageBlob", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("user_id"), field: "USER_ID", editable: false, type: "", width: 80, cellclassname: this.cellClassName },
                    { title: this.$t("employee_id"), field: "EMPLOYEE_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("user_name"), field: "USER_NAME", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: this.$t("organization"), field: "ORGANIZATION", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: this.$t("event"), field: "EVENT", editable: false, type: "", cellclassname: this.cellClassName },

                ];
                //_MAXPK

            },

            onClear() {
                this.$refs.idGridDetail.Clear();;
            },

            async onSearch() {
                let pa = [this.selectedCompany];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1070010_T_STA_NOCACHE', //xài ké
                    para: pa
                };

                if (this.selectedAutoLoad === "Y") {
                    if (this.intervalTime === 30) { //10s
                        this.intervalTime = 0;
                        await this.$refs.idGridWG.onSearch(dso);
                    }
                    this.intervalTime++;
                } else {
                    await this.$refs.idGridWG.onSearch(dso);
                }
            },

            async onSearch2() {

                let pa = [this.selectedCompany];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1070010_T_STA_NOCACHE', //xài ké
                    para: pa
                };
                await this.$refs.idGridWG.onSearch(dso);
                await this.onGetRealData();
            },

            async onGetRealData() {
                let pa = [this.selectedCompany];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1070010_T_REAL_NOCACHE',
                    para: pa
                };
                await this.$refs.idGridDetail.onSearch(dso);
            },

            onSetInterval() {
                if (this.selectedAutoLoad === "Y")
                    this.interval = setInterval(() => {
                        this.onSearch();
                    }, 1000);
            },

            onClearInterval() {
                clearInterval(this.interval);
            },
            cellClassName(row, columnfield, value, rowdata) {
                if (rowdata.STATUS == "1" ) {
                    return "cellOn";
                }
                else {
                    return "cellOff";
                }

                return this.cellClassStatus(rowdata);
            },
            cellClick(event) {
                if (event.column.datafield == "IMAGE") {
                    let data = event.data;
                    let img = data.IMAGE;
                    let url = img ? this._getImageUrlFromBuffer(img) : "noImage";
                    this.img_dialog_url = url;
                    this.img_dialog = true;
                }
            }
        }
    }
</script>
<style>
    .cellOff {
        background-color: #999966 ;
    }

    .cellOn {
        background-color: #34eb64 ;
    }
</style>
