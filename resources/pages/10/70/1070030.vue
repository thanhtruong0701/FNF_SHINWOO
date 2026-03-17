<template>
    <v-container fluid class="px-0 pt-0">

        <v-row no-gutters align="center" justify="center" class="pt-0 font-weight-bold">
            <v-col cols='12' align="left">
                <v-row no-gutters>
                    <v-col cols='4' align="left">
                        <v-card outlined tile v-resize="onResize">
                            <v-card>
                                <v-row no-gutters>
                                    <v-col cols="12" lg="12" align="left">
                                        <v-row no-gutters>
                                            <v-col cols="12" lg="12">
                                                <v-row no-gutters>
                                                    <v-col cols="12" lg="6" class='pl-1 pr-1 pt-2'>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="PK"
                                                                    item-text="TEXT"
                                                                    :label="$t('company')"
                                                                    :lstData="companyList"
                                                                    v-model="selectedCompany">
                                                        </BaseSelect>
                                                    </v-col>
                                                    <v-col cols="12" lg="4" class='pl-1 pr-1 pt-2'>
                                                        <v-progress-circular :rotate="90"
                                                                             :size="30"
                                                                             :width="5"
                                                                             :value="intervalTime"
                                                                             color="red">
                                                            {{ value }}
                                                        </v-progress-circular>
                                                    </v-col>
                                                    <v-col cols="12" lg="2" class='pl-1 pr-1 pt-2'>
                                                        <v-tooltip top>
                                                            <template v-slot:activator="{ on, attrs }">
                                                                <div v-bind="attrs" v-on="on">
                                                                    <v-btn color="blue" small inset hide-details class="subtitle-1 white--text py-1" @click="onSearch()">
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
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" lg="12" class="pt-2">
                                        <BaseGridView ref='idGrid' :headertype="1"
                                                      :editable="true" :multiselect='true'
                                                      :height="limitHeight"
                                                      :header="headerTERMINAL"
                                                      :selectionmode="'singlerow'" :autocheckbox='false'
                                                      @cellDblClick="">
                                        </BaseGridView>
                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-progress-linear color="red darken-2"
                                                       indeterminate rounded
                                                       height="15" v-if="isStart">
                                    </v-progress-linear>
                                    <BaseGridView ref='idGrid2' :headertype="1"
                                                  :editable="true"
                                                  :height="100" :autocheckbox='false'
                                                  :header="headerPROCESS">
                                    </BaseGridView>
                                </v-row>
                            </v-card>
                        </v-card>
                    </v-col>

                    <v-col cols="8" align="right">
                        <v-card outlined tile v-resize="onResize">
                            <v-card>
                                <v-col cols="12" align="center">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="10" align="left" class="py-0">
                                            <v-radio-group v-model="selectedCommand" class="my-0 pt-3">
                                                <v-row>
                                                    <v-col cols="12" lg="6" align="left" class="py-0">
                                                        <v-radio :label="$t('get_user_list')" value="01" color="red"></v-radio>
                                                        <v-divider class="pb-2"></v-divider>
                                                    </v-col>
                                                </v-row>
                                                <v-row>
                                                    <v-col cols="12" lg="6" align="left" class="py-0">
                                                        <v-radio :label="$t('get_log_period')" value="02" color="red"></v-radio>
                                                        <v-divider class="pb-2"></v-divider>
                                                    </v-col>
                                                    <v-col cols="12" lg="3" align="left" class="py-0" v-if="selectedCommand=='02'">
                                                        <BaseDatePicker v-model="selectedFromDate" today
                                                                        :label="$t('from_date')">
                                                        </BaseDatePicker>
                                                    </v-col>
                                                    <v-col cols="12" lg="3" align="left" class="py-0" v-if="selectedCommand=='02'">
                                                        <BaseDatePicker v-model="selectedToDate" today
                                                                        :label="$t('to_date')">
                                                        </BaseDatePicker>
                                                    </v-col>
                                                </v-row>
                                            </v-radio-group>
                                        </v-col>
                                        <v-col cols="12" lg="2" align="left" class="py-0">
                                            <v-row class="d-flex justify-end pt-10" v-if="selectedCommand=='01'">
                                                <BaseButton btn_type="default"
                                                            medium
                                                            icon_type="confirm"
                                                            :btn_text="$t('PROCESS')"
                                                            @onclick="acctionProcess='GET_USER_LIST';onProcessConfirm('GET_USER_LIST',onGetData)" />
                                            </v-row>
                                            <v-row class="d-flex justify-end pt-10" v-if="selectedCommand=='02'">
                                                <BaseButton btn_type="default"
                                                            medium
                                                            icon_type="confirm"
                                                            :btn_text="$t('PROCESS')"
                                                            @onclick="acctionProcess='GET_LOG_PERIOD';onProcessConfirm('GET_LOG_PERIOD',onGetLogPeriod)" />
                                            </v-row>
                                        </v-col>
                                    </v-row>
                                </v-col>

                            </v-card>
                        </v-card>

                        <v-card outlined tile v-resize="onResize">
                            <v-card>
                                <v-col cols="12" align="center">
                                    <v-row no-gutters>
                                        <!--<v-col cols="12" lg="6" align="left" class="py-0" v-if="selectedCommand=='01'">
                                            <BaseGridView ref='idGrid3' :headertype="1"
                                                          :editable="true"
                                                          :height="limitHeight" :selectionmode="'checkbox'"
                                                          :header="headerSERVERUSER">
                                            </BaseGridView>
                                        </v-col>-->
                                        <v-col cols="12" lg="12" align="left" class="py-0" v-if="selectedCommand=='01'">
                                            <BaseGridView ref='idGrid4' :headertype="1"
                                                          :editable="true" :autocheckbox='false'
                                                          :height="limitHeight" :selectionmode="'checkbox'"
                                                          :header="headerTERMINALUSER">
                                            </BaseGridView>
                                        </v-col>

                                    </v-row>
                                </v-col>
                            </v-card>
                        </v-card>
                    </v-col>

                </v-row>

            </v-col>

        </v-row>
        <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>
        <loaduser-dialog ref="Loaduser" :params="params"></loaduser-dialog>
    </v-container>
</template>

<script>
    import HRPhoto from '@/components/part/10/controls/hr_photo.vue';
    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import commonDialog from '@/components/dialog/CommonCodeDialog';
    import DatePicker from '@/components/control/DatePicker';
    import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
    import moment from "moment";
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'
    import Loaduser from '@/components/dialog/LoaduserDialog';



    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-photo': HRPhoto,
            'hr-grid': HRBasicGrid,
            'common-code-dialog': commonDialog,
            'date-picker': DatePicker,
            'action-confirm': ActionConfirm,
            'loaduser-dialog': Loaduser,
        },

        data: () => ({
            selectedTab: 'tab1',
            commonCodeDialog: false,

            actionProcess: '',
            actionDialog: false,

            showAccess: false,
            data: {},
            datas: '',
            col: '',

            //TAB1----------------
            rowNum: 0,

            companyList: [],
            selectedCompany: '',
            selectedCommand: '01',
            selectedFromDate: '',
            selectedToDate: '',
            params: [],
            headerTERMINAL: [],
            headerPROCESS: [],
            headerTERMINALUSER: [],
            headerSERVERUSER: [],
            key: "",
            paramsTerminal: '',
            paramsAccess: '',
            paramsKey: '',
            isStart: false,
            status: "",

            value: 0,
            selectedAutoLoad: 'N',
            interval: null,
            intervalTime: 100,
            isShowpopup: false,
        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 300 },

        },

        created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
        },
        mounted() {
            this.getCompanyList();
            this.createHeader();
            this.onSearch();
        },

        watch: {

            async selectedAutoLoad(value) {
                if (value === "Y") {
                    this.intervalTime = 0;
                    this.value = 0;
                    this.onSetInterval();
                } else {
                    this.value = 0;
                    this.intervalTime = 0;
                    this.onClearInterval();
                }

            },
            async selectedCompany(value) {
                if (value) {
                    await this.onSearch();
                }
            },
            async dialogIsShow(val) {
                if (val === false) {
                    this.value = 0;
                    this.intervalTime = 0;
                    this.onClearInterval();
                    this.selectedAutoLoad = "N"
                    this.$emit('onCloseDialog')
                    this.onSearch();
                } else {

                }
                //console.log(val);
            },

        },
        beforeDestroy() {
            this.onClearInterval();
        },
        methods: {
            onShowuser() {
                this.params = [{ ID: this.paramsTerminal, ACCESS: this.paramsAccess, KEY: this.paramsKey }];
                this.$refs.Loaduser.dialogIsShow = true;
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

            async createHeader() {

                await this.prepareCommonData();

                this.headerTERMINAL = [
                    { title: this.$t("terminal_code"), field: "TERMINAL_CODE", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("terminal_name"), field: "TERMINAL_NAME", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: this.$t("terminal_id"), field: "TERMINAL_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("terminal_ip"), field: "TERMINAL_IP", editable: false, type: "", width: 120, cellclassname: this.cellClassName },
                    { title: this.$t("terminal_version"), field: "TERMINAL_VERSION", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: this.$t("users_count"), field: "USERS_COUNT", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("last_time_online"), field: "LAST_TIME_ONLINE", editable: false, type: "", width: 250, cellclassname: this.cellClassName },
                ];
                this.headerPROCESS = [
                    { title: this.$t("terminal_id"), field: "TERMINAL_ID", editable: true, type: "", width: 100 },
                    { title: this.$t("result"), field: "RESULT_DATA", editable: true, type: "", width: 270 },

                ];
                this.headerTERMINALUSER = [
                    { title: this.$t("terminal_id"), field: "TERMINAL_ID", editable: false, type: "", width: 100 },
                    { title: this.$t("user_id"), field: "USER_ID", editable: false, type: "", width: 100 },
                    { title: this.$t("card_id"), field: "CARD_ID", editable: false, type: "", width: 100 },
                    { title: this.$t("finger_count"), field: "FINGER_COUNT", editable: false, type: "", width: 100 },
                    { title: this.$t("user_name"), field: "USER_NAME", editable: false, type: "", width: 200 },
                    { title: this.$t("access_time"), field: "ACCESS_TIME", editable: false, type: "", width: 100 },

                ];
                //this.headerSERVERUSER = [
                //    { title: this.$t("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100 },
                //    { title: this.$t("id_num"), field: "ID_NUM", editable: false, type: "", width: 100 },
                //    { title: this.$t("card_id"), field: "CARD_ID", editable: false, type: "", width: 100 },
                //    { title: this.$t("full_name"), field: "FULL_NAME", editable: false, type: "", width: 150 },

                //];

            },
            cellClassName(row, columnfield, value, rowdata) {
                if (rowdata.STATUS == "1") {
                    return "cellOn";
                }
                else {
                    return "cellOff";
                }

                return this.cellClassStatus(rowdata);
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
            async onSearch() {
                let pa = [this.user.TCO_COMPANY_PK];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1070030_T_STA_NOCACHE',
                    para: pa
                }

                if (this.selectedAutoLoad === "Y") {
                    if (this.intervalTime === 100) { //10s
                        this.intervalTime = 0;
                        this.value = 0;
                        await this.$refs.idGrid.onSearch(dso);
                        await this.onSeachResult();
                    }
                    this.intervalTime += 10;
                    this.value++;
                } else {
                    await this.$refs.idGrid.onSearch(dso);
                    await this.onSeachResult();
                }
            },
            async onGetData() {
                //console.log(this.$refs.idGrid.onSelectedData());

                let list = this.$refs.idGrid.onSelectedData();
                let datas = [];
                if (list && !Array.isArray(list)) {
                    datas.push(list);
                } else {
                    datas = list;
                }
                let date = new Date();
                this.key = date.getTime();
                let rtn = 0;
                if (datas) {
                    if (datas[0].STATUS != "-1") {
                        this.paramsTerminal = datas[0].TERMINAL_ID;
                        this.paramsAccess = datas[0].ACCESS_BRANCH;
                        this.paramsKey = this.key;
                        let params = [this.selectedCompany, this.selectedAccess, datas[0].TERMINAL_ID, "", this.key];
                        //console.log(params);
                        rtn = await this.onProcessTask('hr_pro_1070030_get_user'
                            , ""
                            , params);
                        //console.log(rtn);
                        if (rtn) {
                            this.isStart = true;
                            await this.onSeachResult();
                            this.selectedAutoLoad = "Y";
                        }

                    }
                    else {
                        this.showNotification("danger", this.$t("terminal is disconnected"), '');
                    }
                }
                else {
                    this.showNotification("danger", this.$t("please choose terminal"), '');
                }
            },
            async onGetLogPeriod() {
                let list = this.$refs.idGrid.onSelectedData();
                let datas = [];
                if (list && !Array.isArray(list)) {
                    datas.push(list);
                } else {
                    datas = list;
                }
                let date = new Date();
                this.key = date.getTime();
                let rtn = 0;
                if (datas) {
                    if (datas[0].STATUS != "-1") {
                        let params = [this.selectedCompany, datas[0].TERMINAL_ID, this.selectedFromDate, this.selectedToDate, this.key, '7'];
                        //console.log(params);
                        rtn = await this.onProcessTask('HR_PRO_1070030_SEND_COMMAND'
                            , ""
                            , params);
                        //console.log(rtn);
                        if (rtn) {
                            this.isStart = true;
                            await this.onSeachResult();
                            this.selectedAutoLoad = "Y";
                        }

                    }
                    else {
                        this.showNotification("danger", this.$t("terminal is disconnected"), '');
                    }
                }
                else {
                    this.showNotification("danger", this.$t("please choose terminal"), '');
                }
            },
            async onSeachResult() {

                let pa = [this.key];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_PRO_CHECK_COMMAND_STATUS',
                    para: pa
                }

                await this.$refs.idGrid2.onSearch(dso);
                let list = this.$refs.idGrid2.getData();
                let datas = [];
                if (list && !Array.isArray(list)) {
                    datas.push(list);
                } else {
                    datas = list;
                }
                this.status = datas[0].STATUS;
                //console.log(datas[0].STATUS)
                if (this.status == "2" || this.status == "3")//2 success  3 error
                {
                    this.isStart = false;
                    this.isShowpopup = true;
                    this.selectedAutoLoad = "N";
                    //console.log(this.selectedCommand);
                    if (this.selectedCommand == '01') {
                        let pa = [this.key];
                        const dso = {
                            type: 'grid',
                            selpro: 'HR_PRO_1070030_TUSER_NOCACHE',
                            para: pa
                        }

                        await this.$refs.idGrid4.onSearch(dso);
                    }
                }
            },

            async onProcessTask(proc, inProcess, params) {
                let rtn = -1;
                this.processStatus = inProcess;
                const dso = {
                    type: 'process',
                    updpro: proc,
                    para: params
                }

                const result = await this._dsoCall(dso, 'process', false)
                if (result) {
                    const rtn = result[0].RTN;
                    return rtn;
                }
            },


        }

    }



</script>
<style>
    .cellOff {
        background-color: #999966 !important;
    }

    .cellOn {
        background-color: #33cc33 !important;
    }
</style>

