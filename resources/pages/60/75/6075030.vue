<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="10">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row no-gutters>
                        <v-col cols="4" class="pl-3  pt-3">
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="2" class="pl-3  pt-3">
                            <BaseSelect outlined :label="$t('cost_group')" v-model="selectedCostGroup" :lstData="costGroupList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="3" class="pl-3  pt-3">
                            <BaseSelect outlined :label="$t('cost_type')" v-model="selectedCostType" :lstData="costTypeList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="3" class="pl-3  pt-3">
                            <BaseSelect outlined :label="$t('ap_type')" v-model="selectedApType" :lstData="apTypeList" item-text="CODE_NM" item-value="CODE" />
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="3" class="pl-3  pt-3">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="1" class="pl-3  pt-3">
                            <BaseDatePicker outlined :label="$t('month')" month v-model="month" default></BaseDatePicker>
                        </v-col>
                        <v-col cols="2" class="pl-3  pt-3">
                            <BaseDatePicker outlined :label="$t('to')" v-model="to_date" end></BaseDatePicker>
                        </v-col>
                        <v-col cols="3" class="pl-3  pt-3">
                            <BaseInput outlined :label="$t('cost_center')" v-model="txtCostCenter" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openCostCenterDialog" />
                        </v-col>
                        <v-col cols="3" class="pl-3  pt-3">
                            <BaseInput outlined :label="$t('organization')" v-model="txtOrganization" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openCostCenterDialog" />
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
        <v-col cols="2" class="pl-5">
            <v-card>
                <v-row no-gutters>
                    <v-col cols="2">
                      <div class="d-flex">
                          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" :disabled="isProcessing" />
                      </div>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="10" class="pl-1 pt-5" v-show="btn_process">
                        <div class="d-flex">
                            <BaseButton icon_type="process" :btn_text="$t('process')" @onclick="On_Click('PROCESS')" :disabled="isProcessing" />
                            <BaseButton icon_type="close" :btn_text="$t('cancel_process')" @onclick="On_Click('DELETE_PROCESS')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                    <v-col cols="10" class="pl-1 pt-5" v-show="btn_SLip">
                        <div class="d-flex">
                            <BaseButton icon_type="process" :btn_text="$t('make_slip')" @onclick="On_Click('GENERATE')" :disabled="isProcessing" />
                            <BaseButton icon_type="close" :btn_text="$t('cancel_make_slip')" @onclick="On_Click('DELETE_GENERATE')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12" class="pl-5 pb-2 pt-2">
                        <v-radio-group dense hide-details class="ma-0 pt-0" row v-model="rd_option">
                            <v-radio :label="$t('detail')" color="orange darken-3" value="1"></v-radio>
                            <v-radio :label="$t('slip ')" color="primary" value="2"></v-radio>
                        </v-radio-group>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="5">
            <v-row>
                <v-col cols="12">
                    <DataGridView ref="gridLeft" :header="[
                                {
                                  dataField: 'ROWNUM',
                                  caption: this.$t('no'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'ITEM_CD',
                                  caption: this.$t('code'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'ITEM_NM',
                                  caption: this.$t('name'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'TR_AMT',
                                  caption: this.$t('trans_amount'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2
                                },
                                {
                                  dataField: 'CCY',
                                  caption: this.$t('ccy'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'BK_RATE',
                                  caption: this.$t('bk rate'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'BAMT',
                                  caption: this.$t('bk amt'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 0
                                }
                              ]" select_mode="Single" :auto_load="false" :max_height="this.windowHeight - 300" sel_procedure="AC_SEL_6075030_MST" upd_procedure="" :filter_paras="[
                                this.selectedCompany,
                                this.lstBizPlace,
                                this.month,
                                this.selectedApType,
                                this.selectedCostGroup,
                                this.selectedCostType,
                                this.rd_option
                              ]" :update_paras="[]" @cellClick="onCellClick" />
                </v-col>
            </v-row>
        </v-col>
        <v-col cols="7" class="pl-5">
            <v-row>
                <v-col cols="12">
                    <DataGridView ref="gridRight" :header="[
                              {
                                dataField: 'ORGANIZATION',
                                caption: this.$t('organization'),
                                allowEditing: false
                              },
                              {
                                dataField: 'PL_CD',
                                caption: this.$t('pl_code'),
                                allowEditing: false
                              },
                              {
                                dataField: 'PL_NM',
                                caption: this.$t('pl_nm'),
                                allowEditing: false
                              },
                              {
                                dataField: 'EMP_NM',
                                caption: this.$t('emp_nm'),
                                allowEditing: false
                              },
                              {
                                dataField: 'TR_AMT',
                                caption: this.$t('tr_amt'),
                                dataType: 'number',
                                formatFloat: 2,
                                allowEditing: false
                              },
                              {
                                dataField: 'BAMT',
                                caption: this.$t('bk_amt'),
                                dataType: 'number',
                                formatFloat: 0,
                                allowEditing: false
                              },
                              {
                                dataField: 'CCY',
                                caption: this.$t('ccy'),
                                allowEditing: false
                              },
                              {
                                dataField: 'BK_RATE',
                                caption: this.$t('bk_rate'),
                                allowEditing: true
                              },
                              {
                                dataField: 'DR_ACCD',
                                caption: this.$t('dr_accd'),
                                allowEditing: false
                              },
                              {
                                dataField: 'CR_ACCD',
                                caption: this.$t('cr_accd'),
                                allowEditing: false
                              }
                            ]" select_mode="Single" :auto_load="false" :max_height="this.windowHeight - 300" sel_procedure="AC_SEL_6075030_DLT" upd_procedure="" :filter_paras="[
                            this.selectedCompany,
                            this.lstBizPlace,
                            this.month,
                            this.selectedApType,
                            this.selectedCostGroup,
                            this.selectedCostType,
                            this.LeftItemCD, 
                            this.LeftItemNM 
                            ]" :update_paras="[]" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <!-- Data Table -->
    <confirm-dialog ref="dlg_Process" @onConfirm="On_CallBack_Data('PROCESS')"></confirm-dialog>
    <confirm-dialog ref="dlg_Generate" @onConfirm="On_CallBack_Data('GENERATE')"></confirm-dialog>
    <confirm-dialog ref="dlg_Delete_pro" @onConfirm="On_CallBack_Data('DELETE_PROCESS')"></confirm-dialog>
    <confirm-dialog ref="dlg_Delete_gener" @onConfirm="On_CallBack_Data('DELETE_GENERATE')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingCostCenter"></cost-center-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    },

    data: () => ({
        selectedCompany: "",
        companyList: [],
        costGroupList: [],
        selectedCostGroup: "%",
        costTypeList: [],
        selectedCostType: "%",
        apTypeList: [],
        selectedApType: "%",
        to_date: "",
        month: "",
        txtCostCenter: "",
        txtCostCenter_PK: "",
        txtOrganization: "",
        txt_action_type: "INSERT",
        rd_option: "1",
        btn_process: false,
        btn_SLip: false,
        dataListMst: [],
        LeftItemCD: "",
        LeftItemNM: "",
        txt_type: "",
        bizPlaceList: [],
        lstBizPlace: "",
    }),
    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.rd_option = "1";
        this.btn_process = true;
        this.btn_SLip = false;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["HR0092", "HR0093", "HR0201"],
            this.selectedCompany
        );
        this.costGroupList = commoncode[0];
        this.costGroupList.push({
            CODE: "%",
            NAME: this.$t("all")
        });
        this.costTypeList = commoncode[1];
        this.costTypeList.push({
            CODE: "%",
            NAME: this.$t("all")
        });
        this.apTypeList = commoncode[2];
        this.apTypeList.push({
            CODE: "%",
            CODE_NM: this.$t("all")
        });
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
    },
    watch: {
        month(val) {
            if (val) {
                // this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        },
        rd_option(val) {
            if (val) {
                this.btn_process = (val == "1") ? true : false;
                this.btn_SLip = (val == "1") ? false : true;
            }
        },
        selectedCompany(val) {
            if (val) {
                this.getBizPlaceList();
            }
        }
    },
    methods: {
        onScroll() {
            this.scrollInvoked++;
        },
        customizeText2({
            value
        }) {
            return `${this._formatNumber(value, 0)}`;
            this.datetime = moment().format("DDMMYYYY") // Date.now();
        },
        async OnPrint() {},
        openCostCenterDialog() {
            this.$refs.refPLCenter.dialogIsShow = true;
        },
        mappingCostCenter(item) {
            this.txtCostCenter = item.NAME;
            this.txtCostCenter_PK = item.PK;
        },
        On_Click(obj) {
            switch (obj) {
                case "SEARCH":
                    this.$refs.gridLeft.loadData();
                    this.$refs.gridRight.Clear();
                    break;
                case "PROCESS":
                    this.txt_action_type = "INSERT";
                    this.txt_type = "PROCESS";
                    this.$refs.dlg_Process.showConfirm(this.$t("are_you_sure_to_process"));
                    break;
                case "DELETE_PROCESS":
                    this.txt_action_type = "DELETE";
                    this.txt_type = "PROCESS";
                    this.$refs.dlg_Delete_pro.showConfirm(this.$t("are_you_sure_to_cancel_process"));
                    break;
                case "GENERATE":
                    this.txt_action_type = "INSERT";
                    this.txt_type = "GENERATE";
                    this.$refs.dlg_Generate.showConfirm(this.$t("are_you_sure_to_generate_slip"));
                    break;
                case "DELETE_GENERATE":
                    this.txt_action_type = "DELETE";
                    this.txt_type = "GENERATE";
                    this.$refs.dlg_Delete_gener.showConfirm(this.$t("are_you_sure_to_cancel_generate_slip"));
                    break;

            }
        },
        On_CallBack_Data(obj) { //console.log(obj)
            switch (obj) {
                case "SEARCH":
                    break;
                case "PROCESS":
                    this.ON_PROCESS_GENERARE_DELETE(obj);
                    break;
                case "DELETE_PROCESS":
                    this.ON_PROCESS_GENERARE_DELETE(obj);
                    break;
                case "GENERATE":
                    this.ON_PROCESS_GENERARE_DELETE(obj);
                    break;
                case "DELETE_GENERATE":
                    this.ON_PROCESS_GENERARE_DELETE(obj);
                    break;
            }
        },
        async ON_PROCESS_GENERARE_DELETE(obj) { //console.log(obj)
            switch (obj) {
                case "PROCESS":
                    const dso = {
                        type: "process",
                        updpro: "AC_PRO_6075030_1",
                        para: [this.txt_action_type, this.selectedCostType, this.selectedCompany, this.lstBizPlace, this.month, this.to_date, this.txt_type]
                    };
                    const result = await this._dsoCall(dso, "process", false);
                    /* console.log(result)
                     var color_msg = result[0].STATUS == 'E'? "warning":"success";
                     this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 );  */
                    break;
                case "GENERATE":
                    const dso1 = {
                        type: "process",
                        updpro: "AC_PRO_6075030_1",
                        para: [this.txt_action_type, this.selectedCostType, this.selectedCompany, this.lstBizPlace, this.month, this.to_date, this.txt_type]
                    };
                    const result1 = await this._dsoCall(dso1, "process", false);
                    break;
                case "DELETE_PROCESS":
                    const dso2 = {
                        type: "process",
                        updpro: "AC_PRO_6075030_1",
                        para: [this.txt_action_type, this.selectedCostType, this.selectedCompany, this.lstBizPlace, this.month, this.to_date, this.txt_type]
                    };
                    const result2 = await this._dsoCall(dso2, "process", false);
                    this.$refs.gridRight.Clear();
                    break;
                case "DELETE_GENERATE":
                    const dso3 = {
                        type: "process",
                        updpro: "AC_PRO_6075030_1",
                        para: [this.txt_action_type, this.selectedCostType, this.selectedCompany, this.lstBizPlace, this.month,  this.to_date, this.txt_type]
                    };
                    const result3 = await this._dsoCall(dso3, "process", false);
                    this.$refs.gridRight.Clear();
                    break;
            }
            this.On_Click('SEARCH');
        },
        async getBizPlaceList() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            };
        },
        onCellClick(item) {
            this.LeftItemCD = item.data.ITEM_CD;
            this.LeftItemNM = item.data.ITEM_NM;
            this.$refs.gridRight.loadData();
        },
        // onAfterLoad(){
        //     var rowData = this.$refs.gridRight.getDataSource(); 
        //     for (var i = 0; i < rowData.length; i++) {
        //         let txt_CCY = rowData[i].CCY;
        //         let poin = (txt_CCY == "VND"? 0 : 2);
        //         var _TR_AMT = '';
        //         var _BAMT = '';
        //         _TR_AMT = this._formatNumber(rowData[i].TR_AMT,poin);  
        //         _BAMT = this._formatNumber(rowData[i].BAMT,poin); 
        //         console.log(_TR_AMT);
        //         this.$refs.gridRight.setCellValue("TR_AMT", _TR_AMT, rowData[i].PK);
        //         this.$refs.gridRight.setCellValue("BAMT", _BAMT, rowData[i].PK);
        //     }
        // },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
                this.selectedCompany = this.companyList[0].PK;
            } else {
                this.companyList = [];
                this.selectedCompany = "";
            }
        }
    }
};
</script>
