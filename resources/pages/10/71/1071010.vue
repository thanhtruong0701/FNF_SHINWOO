<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold fill-height">
        <v-row no-gutters class="h-100">
            <v-col cols="12" lg="4" class="h-100">
                <v-card outlined class="h-100 mx-1 my-1 px-1">
                    <v-row no-gutters>
                        <v-col cols="12">
                            <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="6">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('branch')" :lstData="branchList" v-model="selectedBranch" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6">
                            <GwFlexBox justify="space-between" :noWrap="true">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('access_group')" :lstData="accessGroupDisplayList" v-model="selectedAccessGroup" class="px-1 py-1"> </BaseSelect>
                                <BaseButton icon_type="search" btn_type="icon" :btn_text="$t('search')" @onclick="onSearch" />
                            </GwFlexBox>
                        </v-col>
                    </v-row>

                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('terminals')}}</b></span>
                    </v-row>

                    <BaseGridView :headertype="1" ref='idGridTerminal' 
                        :height="limitHeight2" :rowsheight="25" :columnsheight="25"
                        :header="headerTerminal"
                    ></BaseGridView>


                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('commands')}}</b></span>
                    </v-row>

                    <BaseGridView :headertype="1" ref='idGridTerminalCommand' 
                        :height="limitHeight2" :rowsheight="25" :columnsheight="25"
                        :header="headerCommand"
                    ></BaseGridView>
                </v-card>
            </v-col>
            <v-col cols="12" lg="8" class="h-100">
                <v-card outlined class="h-100 mx-1 my-1 px-1">
                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('monitoring')}}</b></span>
                        <v-spacer></v-spacer>
                        <!-- <BaseButton icon_type="clear" btn_type="default" :btn_text="$t('clear')"  /> -->
                    </v-row>

                    <BaseGridView :headertype="1" ref='idGridMonitoring' 
                        :height="limitHeight" :rowsheight="150" :columnsheight="25"
                        :header="headerMonitoring"
                    ></BaseGridView>
                </v-card>
            </v-col>
        </v-row>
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
        companyList:[],
        branchList:[],
        accessGroupList:[],
        accessGroupDisplayList:[],

        headerTerminal:[],
        headerCommand:[],
        headerMonitoring:[],

        selectedCompany: null,
        selectedBranch: null,
        selectedAccessGroup: null,

        dsoTerminal: {
            type: 'grid',
            selpro: 'tmc_sel_1071010_get_terminal'
        },

        dsoTerminalCommand: {
            type: 'grid',
            selpro: 'tmc_sel_1071010_get_command'
        },

        dsoMonitoring: {
            type: 'grid',
            selpro: 'tmc_sel_1071010_get_monitoring'
        },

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

        interval: null,
        intervalTime: 30,
    }),

    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 150 },
        limitHeight2() { return this.limitHeight/2 - 60  },

    },

    created() {
        this.prepareCommonData();        
    },

    mounted() {
        
    },

    beforeDestroy() {
        this.onClearInterval();
    },

    watch: {
        selectedCompany(value) {
            this.companyChanged();
        },

        selectedBranch(value) {
            this.branchChanged();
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
                self.onSearchMonitoring();
            });
        },
        
        async prepareCommonData() {
            this.companyList = await this._getCompanyByUser(this.user.PK);

            this.headerTerminal = [
                { title: ("id"),  field: "TER_ID",  type: "", width: 50, cellclassname: this.cellClassName},
                { title: ("name"),  field: "TER_NAME",  type: "", cellclassname: this.cellClassName},
                { title: ("ip"),  field: "TER_IP",  type: "", cellclassname: this.cellClassName},
                { title: ("status"),  field: "STATUS",  type: "", cellclassname: this.cellClassName},
                { title: ("last_time_online"),  field: "LAST_TIME_ONLINE",  type: "", cellclassname: this.cellClassName},

                { title: ("_"),  field: "STATUS_CODE",  type: "", visible: false},
            ];

            this.headerCommand = [
                { title: ("command"),  field: "COMMAND_TYPE",  type: "", width: 150, fixed: true},
                { title: ("status"),  field: "STATUS",  type: ""},
                { title: ("description"),  field: "DESCRIPTION",  type: ""},
                { title: ("message"),  field: "STATUS_REMARK",  type: ""},
                { title: ("crt_by"),  field: "CRT_BY",  type: ""},
                { title: ("crt_dt"),  field: "CRT_DT",  type: ""},

                { title: ("completed_dt"),  field: "MOD_DT",  type: ""},
            ];

            this.headerMonitoring = [
                { title: ("terminal"),  field: "TER_NAME",  type: "", width: 150, fixed: true},
                { title: ("user_id"),  field: "USER_ID",  type: ""},
                { title: "image", field: "IMAGE", editable: false, type: "imageBlob", width: 100 },
                { title: ("time"),  field: "CHECK_TIME",  type: "", width: 200},
                { title: ("temperature"),  field: "TEMPERATURE",  type: ""},

                { title: ("emp_id"),  field: "EMP_ID",  type: ""},
                { title: ("full_name"),  field: "FULL_NAME",  type: ""},

            ];

            this.initFirebase();
            this.onSetInterval();
        },

        cellClassName(row, columnfield, value, rowdata) {
            if (rowdata.STATUS_CODE == "1" ) {
                return "cellOn";
            }

            if (rowdata.STATUS_CODE == "0" ) {
                return "cellOff";
            }

            return this.cellClassStatus(rowdata);
        },

        async companyChanged() {
            let listCommonCode = await this._getCommonCode2( ["HR0217", "HR0216"],  this.selectedCompany  );
            this.branchList = listCommonCode[0];
            this.branchList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
            
            this.accessGroupList = listCommonCode[1];
        },

        async branchChanged(){
            this.accessGroupDisplayList = this.accessGroupList.filter(q => this.selectedBranch == 'ALL' || q["VAL5"] == this.selectedBranch );
            this.accessGroupDisplayList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            await this.wait(1000);
            this.onSearch();
        },

        onSetInterval() {
            this.interval = setInterval(() => {
                this.onSearch();
            }, 10000);
                
        },

        onClearInterval() {
            clearInterval(this.interval);
        },

        async onSearch(){
            await this._clearCache("N");
            this.dsoTerminal.para = [this.selectedCompany, this.selectedBranch, this.selectedAccessGroup
                                        , null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null];
            this.$refs.idGridTerminal.onSearch(this.dsoTerminal);

            this.dsoTerminalCommand.para = [this.selectedCompany, this.selectedBranch, this.selectedAccessGroup
                                        , null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null];
            this.$refs.idGridTerminalCommand.onSearch(this.dsoTerminalCommand);
        },

        async onSearchMonitoring(){
            await this._clearCache("N");

            this.dsoMonitoring.para = [this.selectedCompany, this.selectedBranch, this.selectedAccessGroup
                                        , null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null];
            this.$refs.idGridMonitoring.onSearch(this.dsoMonitoring);
        },
    }
}
</script>
<style>
    .cellOff {
        background-color: #f7543f ;
    }

    .cellOn {
        background-color: #34eb64 ;
    }
</style>