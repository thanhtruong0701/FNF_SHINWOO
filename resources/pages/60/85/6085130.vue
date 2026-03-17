<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="12">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row dense>
                        <v-col cols="12">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                                <BaseButton icon_type="process" :btn_text="$t('make_slip')" @onclick="onClickButton('btnMakeSlip')" :disabled="isDisabledMakeSlip" />
                                <BaseButton icon_type="process" :btn_text="$t('cancel_slip')" @onclick="onClickButton('btnCancelSlip')" :disabled="isDisabledCancelSlip" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('biz_center')" v-model="lstBizCenter" :lstData="bizCenterList" item-text="NAME" item-value="PK" />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker outlined v-model="dt_month" :label="$t('months')" month default></BaseDatePicker>
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect outlined :label="$t('slip_status')" v-model="listSlipStatus" :lstData="typeSlipStatus" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect outlined :label="$t('type')" v-model="lstSlipType" :lstData="typeList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseInput outlined :label="$t('seq')" v-model="txtSeq" />
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12">
            <v-row>
                <v-col cols="12">
                    <DataGridView ref="gridData" :header="[
                {
                  dataField: 'NO',
                  caption: this.$t('no'),
                  allowEditing: false,
                },
                {
                  dataField: 'SEQ',
                  caption: this.$t('seq'),
                  allowEditing: false,
                },
                {
                  dataField: 'VOUCHERNO',
                  caption: this.$t('voucher_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('voucher_date'),
                  allowEditing: false,
                  dataType: 'date',
                  format: this.curLang.DATE_FORMAT,
                },
                {
                  dataField: 'TR_CCY',
                  caption: this.$t('ccy'),
                  allowEditing: false,
                },
                {
                  dataField: 'TR_RATE',
                  caption: this.$t('rate'),
                  allowEditing: false,
                },
                {
                  dataField: 'TOT_AMT',
                  caption: this.$t('book_amt'),
                  allowEditing: false,
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('description'),
                  allowEditing: false,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('local_description'),
                  allowEditing: false,
                },
              ]" select_mode="Single" :auto_load="true" :max_height="this.windowHeight - 650" sel_procedure="AC_SEL_6085130_NOCACHE" upd_procedure="" :filter_paras="[this.selectedCompany, this.lstBizPlace, this.dt_month, this.listSlipStatus, this.lstSlipType, this.lstBizCenter ]" :update_paras="[]" @setDataSource="onAfterLoad" @onSelectionChanged="selectionGrid" @cellDblClick="openPopUp" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12">
            <v-row>
                <v-col cols="12">
                    <DataGridView ref="gridDataDTL" :header="[
                {
                  dataField: 'ROWNO',
                  caption: this.$t('no'),
                  allowEditing: false,
                  width: 80,
                },
                {
                  dataField: 'ITEM_CODE',
                  caption: this.$t('item_code'),
                  allowEditing: false,
                },
                {
                  dataField: 'UOM',
                  caption: this.$t('uom'),
                  allowEditing: false,
                },
                {
                  dataField: 'OUTPUT_QTY',
                  caption: this.$t('quantity'),
                  allowEditing: false,
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                },
                {
                  dataField: 'UPRICE',
                  caption: this.$t('u_price'),
                  allowEditing: false,
                  dataType: 'number',
                  formatFloat: 2,
                },
                {
                  dataField: 'OUTPUT_AMT',
                  caption: this.$t('amount'),
                  allowEditing: false,
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                },
                {
                  dataField: 'SAMPLE_YN',
                  caption: this.$t('sample'),
                  allowEditing: false,
                  dataType: 'checkbox',
                },
              ]" select_mode="Single" :auto_load="true" :gridexpandAll="true" :max_height="this.windowHeight - 550" sel_procedure="AC_SEL_6085130_V1" upd_procedure="" :filter_paras="[this.selectedCompany, this.lstBizPlace, this.dt_month, this.mst_PK]" :update_paras="[]" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <!-- Data Table -->
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
</v-container>
</template>

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControl from "@/components/control/DateControl";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/

export default {
    layout: "default",
    middleware: "user",

    components: {
        ConfirmDialog,
        AlertDialog,
        DateControl,
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    },

    data: () => ({
        selectedCompany: "",
        companyList: [],
        bizPlaceList: [],
        lstBizPlace: "",
        listSlipStatus: "2",
        dt_month: "",
        lstSlipType: "ALL",
        typeList: [],
        txtSeq: "",
        isDisabledMakeSlip: true,
        isDisabledCancelSlip: true,
        l_data: 0,
        mst_PK: null,
        txt_Pk_Arr: "",
        seqArray: [],
        currentSeq: null,
        bizCenterList: [],
        lstBizCenter: '',
    }),
    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        this.getCommonCode();
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        typeSlipStatus() {
            return [{
                    PK: "2",
                    TEXT: this.$t("confirm"),
                },
                {
                    PK: "0",
                    TEXT: this.$t("approved"),
                },
            ];
        },
    },
    watch: {
        listSlipStatus(val) {},
    },
    methods: {
        async getCommonCode() {
            const parentCodes = ["CODC0120"];
            const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);
            this.typeList = results[0];
            this.typeList.unshift({
                CODE: "ALL",
                NAME: this.$t("select_all"),
            });

            this.getBizCenter();
            //this.lstSlipType = "ALL";
        },
        async onClickButton(obj) {
            switch (obj) {
                case "btnOnSearch":
                    this.$refs.gridData.loadData();
                    break;
                case "btnMakeSlip":
                    this.txt_Pk_Arr = "";
                    for (let i = 0; i < this.$refs.gridData.getDataSource().length; i++) {
                        this.txt_Pk_Arr += this.$refs.gridData.getDataSource().length[i].PK + ",";
                    }
                    this.action = "makeslip";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("are_you_sure_you_wanna_to_make_slip_for_cost_of_FG_sold_in " + this.dt_month + "?"));
                    break;
                case "btnCancelSlip":
                    this.action = "cancelslip";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("are_you_sure_you_wanna_to_cancel_cost_of_FG_sold?"));
                    break;
            }
        },
        async confirmMaster() {
            if (this.action == "makeslip") {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6085130_MAKE_SLIP",
                    para: [this.selectedCompany, this.dt_month, this.lstBizPlace, this.lstBizCenter],
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result.length > 0) {
                    this.showNotification("success", this.$t(result[0].STATUS), "", 5000);
                }
            } else if (this.action == "cancelslip") {
                const dso1 = {
                    type: "process",
                    updpro: "AC_PRO_6085130_CANCEL_SLIP",
                    para: [this.selectedCompany, this.dt_month, this.mst_PK, this.lstBizPlace],
                };
                const result1 = await this._dsoCall(dso1, "process", false);
                if (result1 != undefined && result1 && result1[0].STATUS) {
                    this.showNotification("success", this.$t(result1[0].STATUS), "", 5000);
                }
            }
        },
        async onAfterLoad() {
            this.l_data = this.$refs.gridData.getDataSource().length;
            if (this.l_data > 0) {
                this.mst_PK = this.$refs.gridData.getDataSource()[0].PK;
                this.isDisabledMakeSlip = true;
                this.isDisabledCancelSlip = false;
            } else {
                this.isDisabledMakeSlip = false;
                this.isDisabledCancelSlip = true;
                this.mst_PK = null;
            }

            //console.log(this.mst_PK);
            this.$refs.gridDataDTL.loadData();
        },
        selectionGrid(e) {
            this.selectedRowsData = e.selectedRowsData;
            console.log(this.selectedRowsData);
        },
        openPopUp({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.PK;
                this.seqArray = this.$refs.gridData.getDataSource().map((x) => x.PK);
                this.$refs.accountSlipDialog.dialogIsShow = true;
            }
        },
        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE_v2",
                para: [this.selectedCompany, this.user.PK],
            };
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, "select", false, "acntStyle");
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async getBizPlace() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE_v2",
                para: [this.mstData.TCO_COMPANY_PK, this.user.PK],
            };
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, "select", false, "acntStyle");
            this.lstBizPlace = this.bizPlaceList[0].PK;
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK],
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }
        },
        async getBizCenter() {
            this.bizCenterList = [];
            const dso_bizcenter_list = {
                type: 'list',
                selpro: 'AC_SEL_BIZ_BY_COMPANY',
                para: [this.selectedCompany]
            }
            this.bizCenterList = await this._dsoCall(dso_bizcenter_list, 'select', false)
            if (this.bizCenterList.length > 0) {
                this.lstBizCenter = this.bizCenterList[0].PK;
            }
        },
    },
};
</script>
