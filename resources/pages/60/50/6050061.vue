<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col fluid class="pa-1">
            <v-card outlined tile>
                <v-container fluid class="pb-0">
                    <v-row dense>
                         <v-col cols="12">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" :disabled="isProcessing" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onExportExcel()" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row>    
                    <v-row no-gutters>
                        <v-col cols="3" class="pl-2 pt-2">
                            <BaseSelect :label="$t('company')" outlined v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="3" class="pl-2 pt-2">
                            <BaseSelect :label="$t('biz_place')" outlined v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <!-- biz place-->
                        <v-col cols="3" class="pl-2 pt-2">
                            <!-- <v-text-field dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('partner_id')" @dblclick="openPartnerDialog" v-model="txtPartnerName"> -->
                            <BaseInput :label="$t('partner_id')" outlined :placeholder="$t('doubleclick_to_get_data')" v-model="txtPartnerName" @dblClick="openPartnerDialog">       
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('show_partner') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearPartner">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset') }}</span>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                            <!-- </v-text-field> -->
                        </v-col>
                        <v-col cols="3" class="pl-2 pt-2">
                            <!-- <v-text-field dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('pl_cd')" @dblclick="openPLDialog" v-model="txtPLNM"> -->
                            <BaseInput :label="$t('pl_cd')" outlined :placeholder="$t('doubleclick_to_get_data')" v-model="txtPLNM" @dblClick="openPLDialog"> 
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openPLDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('show_pl') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset') }}</span>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                            <!-- </v-text-field> -->
                        </v-col>
                        <v-spacer />
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="1" class="pl-2 pt-3">
                            <BaseDatePicker outlined default :label="$t('month')" v-model="month" month />
                        </v-col>
                        <v-col cols="1" class="pl-2 pt-3">
                            <BaseDatePicker outlined start :label="$t('from_date')" v-model="from_date" />
                        </v-col>
                        <v-col cols="1" class="pl-2 pt-3">
                            <BaseDatePicker outlined today :label="$t('to_date')" v-model="to_date" />
                        </v-col>
                        <v-col cols="3" class="pl-2 pt-3">
                            <!-- <v-text-field dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('item')" @dblclick="openGroupItemtDialog" v-model="txtItemName"> -->
                            <BaseInput :label="$t('item')" outlined :placeholder="$t('doubleclick_to_get_data')" v-model="txtItemName" @dblClick="openGroupItemtDialog"> 
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openGroupItemtDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('show_item') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearItem">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset') }}</span>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                            <!-- </v-text-field> -->
                        </v-col>
                        <v-col cols="3" class="pl-2 pt-3">
                            <BaseInput outlined :label="$t('delivery_no')" v-model="txtDeliveryNo" />
                        </v-col>
                        <v-col cols="3" class="pl-2 pt-3">
                            <BaseInput outlined :label="$t('voucher_no')" v-model="txtVoucherNo" />
                        </v-col>
                    </v-row>
                    <v-row dense class="pb-2">
                        <v-col cols="3" class="pl-2 pt-3">
                            <!-- <v-text-field dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('account_name')" @dblclick="openAccountDialog" v-model="txtAccountName"> -->
                            <BaseInput :label="$t('account_name')" outlined :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog">      
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('show_account') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset') }}</span>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                            <!-- </v-text-field> -->
                        </v-col>
                        <!-- Status -->
                        <v-col cols="3" class="pl-2 pt-3">
                            <BaseSelect :label="$t('status')" outlined v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" :text_all="$t('select_all')"/>
                        </v-col>
                        <v-col cols="3" class="pl-2 pt-3">
                            <BaseInput :label="$t('seq')" outlined v-model="txtSeq" />
                        </v-col>
                        <v-col cols="2" class="pl-2 pt-3">
                            <BaseSelect :label="$t('report_type')" outlined v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2" class="pl-2 pt-3" v-show="false">
                            <BaseSelect :label="$t('wh_name')" outlined v-model="selectedWH" :lstData="lstWH" item-text="TEXT" item-value="PK" />
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>

    <v-row align="center">
        <v-col cols="12">
            <v-card v-resize="onResize">
                <DataGridView ref="grid_RATE" :header="grdHeader" sel_procedure="AC_SEL_6050061" upd_procedure="" select_mode="Single" :update_paras="[]" :filter_paras="[
                selectedCompany,
                lstBizPlace,
                from_date,
                to_date ,
                txtVoucherNo, 
                txtPartnerPK,
                txtItem_PK,
                txtPLPK, 
                txtAccountPK , 
                txtDeliveryNo , 
                txtSeq , 
                selectedStatus, 
                selectedWH,
                type_date 
            ]" :is_allow_paste="false" :max_height="limitHeight" :filterRow="true" @onSelectionChanged="onSelectionChanged" />
                <!-- <DxDataGrid
            ref="grid_RATE"
            column-resizing-mode="widget"
            :allow-column-resizing="true"
            :data-source="dataList"
            :height="limitHeight"
            :show-borders="true"
            :show-row-lines="true"
            :loadPanel="{
              enabled: true,
              text: $t('is_loading', 'common')
            }"
            @row-updated="onCellChanged"
            @selection-changed="onSelectionChanged"
            :columns="grdHeader"
          >
            <DxPaging :page-size="dataList.length" />
            <DxKeyboardNavigation :edit-on-key-press="true" />
            <DxSelection mode="single" v-if="true" />
            <DxSummary>
                  <DxTotalItem column="AP_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="AP_TRFAMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="AP_TRAMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
            </DxSummary>
          </DxDataGrid> -->
            </v-card>
        </v-col>
    </v-row>
    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :AcntType="true"></partner-dialog>
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPlUnit"></pl-unit-dialog>
    <item-acc-group-dialog ref="groupItemDialog" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
import {
    DxGroupItem,
} from 'devextreme-vue/data-grid';
export default {
    layout: "default",
    middleware: "user",
    /*--------------- components ------------------------------*/
    components: {
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        DxGroupItem
    },
    /*--------------- data ------------------------------*/
    data: () => ({
        actionDialog: false,
        companyList: [],
        from_date: "",
        to_date: "",
        selectedCompany: "ALL",
        txtPartnerID: "",
        txtPartnerName: "",
        txtPartnerPK: "",
        txtPLCD: "",
        txtPLNM: "",
        txtPLPK: "",
        txtAccountPK: "",
        txtAccountCode: "",
        txtAccountName: "",
        dataList: [],
        selectList: [],
        beforeDataUpdate: [],
        multiSelectMode: false,
        lstBizPlace: "",
        bizPlaceList: [],
        txtDeliveryNo: "",
        txtVoucherNo: "",
        txtSeq: "",
        statusList: [],
        selectedStatus: "",
        lstWH: [],
        cbo_Report: [],
        sel_Report: "",
        selectedWH: "",
        month: "",
        txtItemCode: "",
        txtItemName: "",
        txtItem_PK: "",
        type_date: "AP_STOCK",
    }),

    /*--------------- created ------------------------------*/
    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
    },

    /*--------------- computed ------------------------------*/

    computed: {
        typedateList() {
            return [{
                    value: "AP_STOCK",
                    text: this.$t('settlement')
                },
                {
                    value: "IN_STOCK",
                    text: this.$t('occurrence')
                },
                {
                    value: "AP_TRANS",
                    text: this.$t('trans_date')
                }
            ]
        },
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 330;
        },
        grdHeader() {
            const self = this;
            const head1 = [{
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: 80
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: 150
                },
                {
                    dataField: "TAKEIN_DATE",
                    caption: this.$t("takein_date"),
                    width: 80
                },
                {
                    dataField: "SLIP_NO",
                    caption: this.$t("slip_no"),
                    width: 80
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    width: 80,
                    dataType: 'date',
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucherno"),
                    width: 80
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    width: 80
                },
                {
                    dataField: "AP_QTY",
                    caption: this.$t("ap_qty"),
                    width: 100,
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                },
                {
                    dataField: "AP_TRFAMT",
                    width: 100,
                    caption: this.$t("ap_trfamt"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                },
                {
                    dataField: "AP_TRAMT",
                    width: 100,
                    caption: this.$t("ap_tramt"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                },
                {
                    dataField: "WH_NAME",
                    width: 80,
                    caption: this.$t("wh_name"),

                },
                {
                    dataField: "PL_CD",
                    caption: this.$t("pl_cd"),
                    width: 80

                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_nm"),
                    width: 150

                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: 150

                },
                {
                    dataField: "STATUS",
                    caption: this.$t("status"),
                    width: 80

                },
                {
                    dataField: "APTR_TYPE",
                    caption: this.$t("aptr_type"),
                    width: 80

                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),
                    width: 80

                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                    width: 80,
                    dataType: 'date',
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    width: 80

                }
            ];
            return head1;
        }
    },

    /*--------------- watch ------------------------------*/

    watch: {
        selectedCompany(value) {
            if (value && this.isProcess == false) {
                this.isProcess = true;
                this.onSearch();
                this.getBizPlaceList();
            }
        },

        txtPartnerName(val) {
            if (!val) {
                this.txtPartnerPK = "";
                this.txtPartnerID = "";
            }
        },
        txtPLNM(val) {
            if (!val) {
                this.txtPLPK = "";
                this.txtPLCD = "";
            }
        },
        month(val) {
            if (val) {
                this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        },
    },
    /*--------------- mounted ------------------------------*/

    mounted() {},

    /*---------------------- methods -------------------------*/
    methods: {
        /*-------Get company list   ---------------*/
        async getCompanyList() {
            this.companyList = await this._getCompany();
            this.selectedCompany = this.companyList[0].PK;
            const result_status = await this._getCommonCode('ACBG0010', '');
            this.statusList = [...result_status.filter(x => x.VAL1 == 'Y')];
            const result_REPORT = await this._getCommonCode("ACJS0210", "");
            this.cbo_Report = result_REPORT;
            this.cbo_Report.forEach(e => {
                    if (e.DEF_YN == "Y") {
                        this.sel_Report = e.CODE;
                    }
            });
            this.getWH();
            this.getBizPlaceList();
        },

        /*-------Search ---------------*/
        async onSearch() {
            this.$refs.grid_RATE.loadData();
            // const dso = {
            //   type: "grid",
            //   selpro: "ac_sel_6050060",
            //   para: [
            //     this.selectedCompany,
            //     this.from_date,
            //     this.to_date ,
            //     '' , 
            //     this.txtPartnerPK,
            //     '' , 
            //     '' , 
            //     '' , 
            //     '' , 
            //     '' , 
            //     '2' , 
            //   ]
            // };
            // const res = await this._dsoCall(dso, "select", false);
            // if (res) {
            //   this.dataList = res;
            // }
        },
        /*-------openPartnerDialog ---------------*/
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        /*-------mappingPartner ---------------*/
        mappingPartner(item) {
            this.txtPartnerID = item.PARTNER_ID;
            this.txtPartnerName = item.PARTNER_ID + ' - ' + item.PARTNER_NAME;
            this.txtPartnerPK = item.PK;
        },
        onClearPartner() {
            this.txtPartnerID = '';
            this.txtPartnerName = '';
            this.txtPartnerPK = '';
        },
        /*-------openPLDialog ---------------*/
        openPLDialog() {
            this.$refs.plUnitDialog.dialogIsShow = true;
        },
        /*-------mappingPartner ---------------*/
        mappingPlUnit(item) {
            // console.log(item);
            this.txtPLCD = item.PL_CD;
            this.txtPLNM = item.PL_CD_NM;
            this.txtPLPK = item.PK;

        },
        onClearPL() {
            this.txtPLCD = '';
            this.txtPLNM = '';
            this.txtPLPK = '';
        },
        /*---------------openAccountDialog--------------------- */
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        /*----------------mapping/Clear Account---------------------*/
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
            this.txtAccountPK = item.PK;
        },
        onClearACC() {
            this.txtAccountCode = '';
            this.txtAccountName = '';
            this.txtAccountPK = '';
        },
        /*---------------openItemDialog--------------------- */
        openGroupItemtDialog() {
            this.$refs.groupItemDialog.dialogIsShow = true;
        },
        /*----------------mapping/Clear Item---------------------*/
        mappingItem(item) {
            this.txtItem_PK = item.PK;
            this.txtItemName = item.ITEM_CODE + " - " + item.ITEM_NAME;
            this.txtItemCode = item.ITEM_CODE;
        },
        onClearItem() {
            this.txtItemCode = '';
            this.txtItemName = '';
            this.txtItem_PK = '';
        },
        /*-------summaryFooter ---------------*/
        summaryFooter({
            value
        }) {
            return `${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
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
        async getWH() {
            const dso = {
                type: "list",
                selpro: "ACNT_SP_SEL_WH",
                para: [this.selectedCompany]
            };
            const result = await this._dsoCall(dso, "select", false);
            var add_result = {
                PK: "ALL",
                NAME: this.$t("select_all")
            };
            if (result) {
                result.push(add_result);
                this.lstWH = result;
                this.selectedWH = "ALL";
            } else {
                this.lstWH = add_result;
            }
        },
        /*-------onExportExcel ---------------*/
        async onExportExcel() {
            //const cbo_ReportExcel = await this._getCommonCode('ACRPT01', this.selectedCompany);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACJS0210";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selectedCompany,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_FR_DATE: this.from_date,
                P_FR_TO: this.to_date,
                P_VOUCHER_NO: this.txtVoucherNo,
                P_PARTNER_PK: this.txtPartnerPK,
                P_ITEM_PK: this.txtItem_PK,
                P_PL_PK: this.txtPLPK,
                P_ACC_PK: this.txtAccountPK,
                P_DELIVERY_NO: this.txtDeliveryNo,
                P_SEQ: this.txtSeq,
                P_STATUS: this.selectedStatus,
                P_WH_PK: this.selectedWH,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1

            }];
            console.log(param);
            var file_nm = report_info.VAL1 + "_" + report_info.VAL8 + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {

                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
        /*-------onSelectionChanged ---------------*/

        onSelectionChanged({
            selectedRowKeys
        }) {
            this.selectList = selectedRowKeys;
        },
        /*-------valueChanged ---------------*/

        // valueChanged(e, colName, rowIndex) {
        //   const newValue = e.value ? "Y" : "N";
        //   this.changeValue(newValue, colName, rowIndex, true);
        // },

        // /*-------changeValue ---------------*/
        // changeValue(value, key, idx, isModified) {
        //   this.dataList.map((item, index) => {
        //     if (index === idx) {
        //       this.$set(item, key, value);
        //       if (isModified && item.PK && item._rowstatus != "i") {
        //         item._rowstatus = "u";
        //       }
        //     }
        //   });
        // },

        //===========================================================================================================
        //===========================================================================================================
        //check change data
        /* onCellChanging(data)
           {
             this.beforeDataUpdate =  JSON.parse(JSON.stringify(data.oldData));
           }, */

        onCellChanged(data) {
            let afterUpdateData = data.data;
            let bCheck =
                JSON.stringify(this.beforeDataUpdate) ===
                JSON.stringify(afterUpdateData); // check change data

            if (!bCheck) {
                for (let i = 0; i < this.dataList.length; i++) {
                    if (data.data.PK === this.dataList[i].PK && data.data.PK > 0) {
                        this.dataList[i]._rowstatus = "u";
                        break;
                    }
                }
            }

            this.beforeDataUpdate = [];
        }

        //===========================================================================================================
        //===========================================================================================================
    }
};
</script>
