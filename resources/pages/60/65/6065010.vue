<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="12">
            <v-card>
                <v-row no-gutters>
                    <v-col cols="2" class="pl-5 pt-4">
                        <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_Company" v-model="sel_Company" @change="onChangeCompany()"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-4">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('balance')" :items="[{CODE:1, NAME:$t('monthly')},{CODE:2, NAME:$t('quater')},{CODE:3, NAME:$t('year')}]" v-model="sel_Banlance"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-4">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('quater')" v-show="vshow_quater" :items="[{CODE:1, NAME:$t('i')},{CODE:2, NAME:$t('ii')},{CODE:3, NAME:$t('iii')},{CODE:4, NAME:$t('iv')}]" v-model="sel_Quater"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-4">
                        <date-control :type='type_dt_mmyy' @returnValue="dt_mmyy = $event"></date-control>
                    </v-col>
                    <v-col cols="1" class="pl-5 pt-4">
                        <date-picker :isDisabled="false" :label="$t('fr_date')" :inputValue="dt_from_input" @returnValue="dt_from = $event"></date-picker>
                    </v-col>
                    <v-col cols="1" class="pl-5 pt-4  ">
                        <date-picker :isDisabled="false" :label="$t('to_date')" :inputValue="dt_to_input" @returnValue="dt_to = $event"></date-picker>
                    </v-col>
                    <v-col cols="2" align="center" class="pt-4 pr-10">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="DXG_GridData('SEARCH')" :disabled="isProcessing" />  
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="On_Print()" :disabled="isProcessing" />
                        </div>
                        <!-- <v-btn icon tile color="success" :disabled="false" @click="On_Print">
                            <v-icon dark>mdi-file-excel</v-icon>
                        </v-btn>
                        <v-btn icon tile :color="currentTheme" :disabled="false" @click="DXG_GridData('SEARCH')">
                            <v-icon dark> mdi-magnify</v-icon>
                        </v-btn> -->
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="2" class="pl-5  pt-4">
                        <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5  pt-4">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="[{CODE:2, NAME:$t('confirmed')},{CODE:0, NAME:$t('approved')}]" v-model="sel_Status"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5  pt-4">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('currency')" :items="cbo_Ccy" v-model="sel_Ccy"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-4">
                        <v-text-field clearable dense hide-details :label="$t('ex_rate')" v-model="txt_bk_rate"></v-text-field>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-4">
                        <v-text-field clearable dense hide-details v-model="txt_tr_rate"></v-text-field>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-4 pr-5">
                        <v-text-field clearable dense hide-details :label="$t('unit')" v-model="txt_Unit"></v-text-field>
                    </v-col>

                </v-row>
                <v-row no-gutters>
                    <v-col cols="2" class="pl-5  pt-4">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('tax_rate')" :items="cbo_TaxRate" v-model="sel_TaxRate"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5  pt-4">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher')" :items="[{CODE:1, NAME:$t('voucher_no')},{CODE:2, NAME:$t('voucher_app')}]" v-model="sel_VoucherType"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5  pt-4">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('vat_type')" :items="[{CODE:1, NAME:$t('in')},{CODE:2, NAME:$t('out')}]" v-model="sel_VatType"></v-select>
                    </v-col>
                    <v-col cols="3" class="pl-5 pt-4 ">
                        <v-text-field dense :readonly="true" hide-details @dblclick="DLG_POP('ACCOUNT')" :label="$t('account')" v-model="txt_ACC_NM">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('ACCOUNT')">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_ACC_PK='',txt_ACC_CD='',txt_ACC_NM=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </v-text-field>
                    </v-col>
                    <v-col cols="3" class="pl-5 pt-4 pr-5">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('language')" :items="cbo_Language" v-model="sel_Language"> </v-select>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="2" class="pl-5  pt-4 ">
                        <v-text-field clearable dense hide-details :label="$t('voucher_no')" v-model="txt_VoucherNo"></v-text-field>
                    </v-col>
                    <v-col cols="2" class="pl-5  pt-4 ">
                        <v-text-field clearable dense hide-details :label="$t('invoice_no')" v-model="txt_InvoiceNo"></v-text-field>
                    </v-col>
                    <v-col cols="2" class="pl-5  pt-4 ">
                        <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txt_Seq"></v-text-field>
                    </v-col>
                    <v-col cols="3" class="pl-5 pt-4 ">
                        <v-text-field dense :readonly="true" hide-details @dblclick="DLG_POP('CUSTOMER')" :label="$t('customer')" v-model="txt_Customer_NM">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('CUSTOMER')">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_Customer_PK='',txt_Customer_CD='',txt_Customer_NM=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </v-text-field>
                    </v-col>
                    <v-col cols="3" class="pl-5 pt-4  pr-5">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('report')" :items="cbo_ReportExcel" v-model="sel_ReportExcel"></v-select>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="6" class="pl-5  pt-4 pb-3">

                    </v-col>
                    <v-col cols="2" class="pl-5  pt-4 pb-3">
                        <v-text-field :readonly="true" background-color="red lighten-5" dense hide-details :label="$t('total_invoices')" v-model="txt_total"></v-text-field>
                    </v-col>
                    <v-col cols="2" class="pl-5  pt-4 pb-3">
                        <v-text-field :readonly="true" background-color="red lighten-5" dense hide-details :label="$t('sum_net_amt')" v-model="txt_sum_net_amt"></v-text-field>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-4  pb-3">
                        <v-text-field :readonly="true" background-color="red lighten-5" dense hide-details :label="$t('sum_vat_amt')" v-model="txt_sum_vat_amt"></v-text-field>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col cols="12" class="pt-2">
            <DataGridView ref="grid_data" :max_height="limitHeight" :header="[
                                    {  dataField: 'NUM',            caption: this.$t('no') ,                allowEditing: false , width:50 },
                                    {  dataField: 'SEQ',            caption: this.$t('seq') ,               allowEditing: false , width:50 }, 
                                    {  dataField: 'SERI_NO',        caption: this.$t('seri_no') ,           allowEditing: false , width:80 },
                                    {  dataField: 'INVOICE_DATE',   caption: this.$t('invoice_date') ,      allowEditing: false , width:80, dataType: 'date'},
                                    {  dataField: 'INVOICE_NO',     caption: this.$t('invoice_no') ,        allowEditing: false , width:80 },
                                    {  dataField: 'PARTNER_NAME',   caption: this.$t('partner_name') ,      allowEditing: false , width:220},
                                    {  dataField: 'TAX_CODE',       caption: this.$t('tax_code') ,          allowEditing: false , width:80 },
                                    {  dataField: 'ADDRESS',        caption: this.$t('address') ,           allowEditing: false , width:180}, 
                                    {  dataField: 'TCO_CIITEM_NM',  caption: this.$t('tco_ciitem_nm') ,     allowEditing: false , width:180},   
                                    {  dataField: 'CCY',            caption: this.$t('ccy') ,               allowEditing: false , width:80 },  
                                    {  dataField: 'TAX_RATE',       caption: this.$t('tax_rate') ,          allowEditing: false , width:80 },   
                                    {  dataField: 'NET_AMT',        caption: this.$t('net_amt') ,           allowEditing: false , width:100, dataType: 'number',  formatFloat: 2 },  
                                    {  dataField: 'TAX_AMT',        caption: this.$t('tax_amt') ,           allowEditing: false , width:100, dataType: 'number',  formatFloat: 2 },   
                                    {  dataField: 'VOUCHERNO',      caption: this.$t('voucherno') ,         allowEditing: false , width:100},  
                                    {  dataField: 'TR_DATE',        caption: this.$t('tr_date') ,           allowEditing: false , width:100 , dataType: 'date'},  
                                    {  dataField: 'CRT_BY',         caption: this.$t('crt_by') ,            allowEditing: false , width:100},    
                                 ]"  @setDataSource="onAfterLoad" select_mode="Single"  @cellDblClick="onRowDblClick"
                                 sel_procedure="AC_SEL_6065010_01" 
                                 :filter_paras="[sel_Company, dt_mmyy, sel_VatType, sel_TaxRate, sel_Ccy, sel_Status, txt_Customer_PK, txt_InvoiceNo, txt_ACC_CD, txt_Seq, txt_VoucherNo, sel_Banlance, dt_from, dt_to, lstBizPlace]" />

            <!-- <DxDataGrid ref="grid_data" :data-source="dxg_data" :height="limitHeight" :allow-column-resizing="true" :cache-enabled="false"
             :column-auto-width="$vuetify.breakpoint.smAndDown" column-resizing-mode="widget" :hoverStateEnabled="true" 
             :no-data-text="$t('no_data')" :selection="{ mode: 'single' }"
             :onRowDblClick="onRowDblClick" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                <DxColumn data-field="NUM" :caption="$t('no')"></DxColumn>
                <DxColumn data-field="SEQ" :caption="$t('seq')"></DxColumn>
                <DxColumn data-field="SERI_NO" :caption="$t('seri_no')"></DxColumn>
                <DxColumn data-field="INVOICE_DATE" :caption="$t('invoice_date')" data-type="date" css-class="cell-align-center" :format="curLang.DATE_FORMAT"></DxColumn>
                <DxColumn data-field="INVOICE_NO" :caption="$t('invoice_no')"></DxColumn>
                <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name')"></DxColumn>
                <DxColumn data-field="TAX_CODE" :caption="$t('tax_code')"></DxColumn>
                <DxColumn data-field="ADDRESS" :caption="$t('address')"></DxColumn>
                <DxColumn data-field="TCO_CIITEM_NM" :caption="$t('tco_ciitem_nm')"></DxColumn>
                <DxColumn data-field="CCY" :caption="$t('ccy')"></DxColumn>
                <DxColumn data-field="TAX_RATE" :caption="$t('tax_rate')"></DxColumn>
                <DxColumn data-field="NET_AMT" :caption="$t('net_amt')" data-type="number" format="#,###,###,###.##"></DxColumn>
                <DxColumn data-field="TAX_AMT" :caption="$t('tax_amt')" data-type="number" format="#,###,###,###.##"></DxColumn>
                <DxColumn data-field="VOUCHERNO" :caption="$t('voucherno')"></DxColumn>
                <DxColumn data-field="TR_DATE" :caption="$t('tr_date')" data-type="date" css-class="cell-align-center" :format="curLang.DATE_FORMAT"></DxColumn>
                <DxColumn data-field="CRT_BY" :caption="$t('crt_by')"></DxColumn>
                <DxEditing mode="cell" start-edit-action="Click" :allow-updating="false" />
                <DxPaging v-if="dxg_data.length < 500" :page-size="dxg_data.length" />
                <DxScrolling v-else mode="infinite" />
            </DxDataGrid> -->
        </v-col>
    </v-row>

    <alert-dialog ref="alertDialog"></alert-dialog>
    <dynamic-dialog ref="dlg_pop" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="CallBack_DLG" />
    <account-dialog ref="accountDialog" @returnAccountInfo="CallBack_DLG" :acc_type="sel_SumPos" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" :bizPlace="bizPlaceList" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import NumberControl from '@/components/control/NumberControl.vue';
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
import listToTree from "list-to-tree-lite"
import moment from "moment"
import PartnerDialog from "@/components/dialog/PartnerDialog";
import AccountSlipDialog from "@/components/dialog/AccountSlipDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        DatePicker,
        DateControl,
        NumberControl,
        DynamicDialog,
        AccountDialog,
        PartnerDialog,
        AccountSlipDialog,
    },
    /*############### data ##########################*/
    data: () =>
        ({
            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg: "",

            cbo_Company: [],
            sel_Company: "",
            cbo_Banlance: [],
            sel_Banlance: "",
            cbo_Quater: [],
            sel_Quater: 1,
            type_dt_mmyy: 'years',
            dt_mmyy: '',
            dt_from: '',
            dt_to: '',
            bizPlaceList: [],
            lstBizPlace: "",
            cbo_Status: [],
            sel_Status: "",
            cbo_Ccy: [],
            sel_Ccy: "",
            txt_tr_rate: 1,
            txt_bk_rate: 1,
            txt_Unit: 1,
            cbo_TaxRate: [],
            sel_TaxRate: "",
            cbo_VatType: [],
            sel_VatType: "",
            txt_ACC_PK: 0,
            txt_ACC_CD: '',
            txt_ACC_NM: '',
            txt_VoucherNo: '',
            txt_InvoiceNo: '',
            txt_Seq: '',
            txt_Customer_PK: '',
            txt_Customer_CD: '',
            txt_Customer_NM: '',
            cbo_Language: [],
            sel_Language: "",
            cbo_VoucherType: [],
            sel_VoucherType: "",
            cbo_ReportExcel: [],
            sel_ReportExcel: "",
            dxg_data: [],
            txt_Bookccy: 1,
            vshow_quater: false,
            defaultType_dtfr: "today",
            defaultType_dtto: "today",
            dt_from_input: "",
            dt_to_input: "",
            txt_total: 0,
            txt_sum_net_amt: 0,
            txt_sum_vat_amt: 0,
            seqArray: [],
            currentSeq: null,
            sel_SumPos: "%"
        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();

    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {

                this.getCommonCode("LANG");
                this.getCommonCode("CCY");
                this.getCommonCode("TAXRATE");
                this.getCommonCode("REPORT_EXCEL");
                this.getCommonCode("BOOK_CCY");
                this.getBiz_place();
            }
        },
        sel_Ccy(val) {
            if (val) {
                this.GET_EX_RATE(this._CurrentDate(), val)
                this.GET_BOOK_RATE(this._CurrentDate(), this.txt_Bookccy);
            }
        },
        dt_mmyy(val) {
            if (val) {
                this.On_change_date();
            }
        },
        sel_Banlance(val) {
            if (val) {
                this.On_change_date();
            }
        },
        sel_Quater(val) {
            if (val) {
                this.On_change_date();
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 370
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
        this.sel_Status = 2;
        this.sel_Banlance = 1;
        this.sel_VoucherType = 1;
        this.sel_Quater = 1;
        this.sel_VatType = 1;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
                this.sel_Company = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.sel_Company = "";
            }
        },
        async getBiz_place() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.sel_Company, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async getCommonCode(obj) {
            var Param = [];
            switch (obj) {
                case "LANG":
                    this.Param = 'COAB0070';
                    break;
                case "CCY":
                    this.Param = 'ACAB0110';
                    break;
                case "TAXRATE":
                    //this.Param = 'ACCR0110';
                    const result_TaxRate = await this._getCommonCode("ACCR0110", "");
                        result_TaxRate.unshift({
                            CODE: 'ALL',
                            NAME: this.$t('select_all')
                        })
                        this.cbo_TaxRate = result_TaxRate;
                        this.sel_TaxRate = 'ALL';
                    break;
                case "REPORT_EXCEL":
                    this.Param = "ACBG0211";
                    const result_ReportExcel = await this._getCommonCode("ACBG0211", "");
                    this.cbo_ReportExcel = result_ReportExcel;
                    this.cbo_ReportExcel.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                            this.sel_ReportExcel = e.CODE;
                        }
                    });
                    break;
                case "BOOK_CCY":
                    this.Param = "ACBG0040";
                    break;

            }
            const result = await this._getCommonCode(this.Param, this.sel_Company);
            //console.log(result)
            if (result.length > 0) {
                switch (obj) {
                    case "LANG":
                        this.cbo_Language = result;
                        this.sel_Language = result[0].CODE;
                        break;
                    case "CCY":
                        this.cbo_Ccy = result;
                        this.sel_Ccy = result[0].CODE;
                        break;
                    // case "TAXRATE":
                    //     var copy_result = [...result];
                    //     copy_result.unshift({
                    //         CODE: 'ALL',
                    //         NAME: this.$t('select_all')
                    //     })
                    //     this.cbo_TaxRate = copy_result;
                    //     this.sel_TaxRate = 'ALL';
                    //     break;
                    // case "REPORT_EXCEL":
                    //     this.cbo_ReportExcel = result;
                    //     this.sel_ReportExcel = result[0].CODE;
                    //     break;
                    case "BOOK_CCY":
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y') {
                                this.txt_Bookccy = result[i].CODE;
                            }
                        }
                        this.sel_Ccy = this.txt_Bookccy;
                        break;
                }
            }
        },
        On_change_date() {
            //1:Month, 2:Quater, 3:Year 
            this.vshow_quater = false;
            //month
            if (this.sel_Banlance == 1) {
                this.type_dt_mmyy = 'months';
                this.dt_from_input = moment(this.dt_mmyy, 'YYYYMM').startOf('month').format('YYYYMMDD');
                this.dt_to_input = moment(this.dt_mmyy, 'YYYYMM').endOf('month').format('YYYYMMDD');
            }
            if (this.sel_Banlance == 3) {
                this.type_dt_mmyy = 'years';
                this.dt_from_input = moment(this.dt_mmyy, 'YYYYMM').startOf('year').format('YYYYMMDD');
                this.dt_to_input = moment(this.dt_mmyy, 'YYYYMM').endOf('year').format('YYYYMMDD');
            }
            if (this.sel_Banlance == 2) {
                this.vshow_quater = true;
                this.type_dt_mmyy = 'years';

                if (this.sel_Quater == 1) {
                    this.dt_from_input = this.dt_mmyy.substr(0, 4) + "0101";
                    this.dt_to_input = this.dt_mmyy.substr(0, 4) + "0331";
                    console.log(this.dt_to_input)
                }
                if (this.sel_Quater == 2) {
                    this.dt_from_input = this.dt_mmyy.substr(0, 4) + "0401";
                    this.dt_to_input = this.dt_mmyy.substr(0, 4) + "0630";
                    console.log(this.dt_to_input)
                }
                if (this.sel_Quater == 3) {
                    this.dt_from_input = this.dt_mmyy.substr(0, 4) + "0701";
                    this.dt_to_input = this.dt_mmyy.substr(0, 4) + "0930";
                    console.log(this.dt_to_input)
                }
                if (this.sel_Quater == 4) {
                    this.dt_from_input = this.dt_mmyy.substr(0, 4) + "1001";
                    this.dt_to_input = this.dt_mmyy.substr(0, 4) + "1231";
                    console.log(this.dt_to_input)
                }

            }
        },
        async GET_EX_RATE(p_date, p_ccy_trans) {
            if (p_ccy_trans != 'null' && p_ccy_trans != '') {
                var _rate_trans = await this._getExchangeRate(p_date, this.sel_Company, p_ccy_trans);
                this.txt_tr_rate = this._formatCurrency(Number(_rate_trans), '', '2');
            }
        },
        async GET_BOOK_RATE(p_date, p_ccy_book) {
            if (p_ccy_book != 'null' && p_ccy_book != '') {
                var _rate_book = await this._getExchangeRate(p_date, this.sel_Company, p_ccy_book);
                this.txt_bk_rate = this._formatCurrency(Number(_rate_book), '', '0');
            }
        },

        async DXG_GridData(obj) {
            var sp = "";
            switch (obj) {
                case 'SEARCH':
                     this.$refs.grid_data.loadData();
                    // this.sp = "AC_SEL_6065010_01";
                    // const dso = {
                    //     type: 'grid',
                    //     selpro: this.sp,
                    //     para: [this.sel_Company, this.dt_mmyy, this.sel_VatType, this.sel_TaxRate, this.sel_Ccy, this.sel_Status, this.txt_Customer_PK, this.txt_InvoiceNo, this.txt_ACC_CD, this.txt_Seq, this.txt_VoucherNo, this.sel_Banlance, this.dt_from, this.dt_to, this.lstBizPlace]
                    // }
                    // this.dxg_data = await this._dsoCall(dso, 'select', false);
                    // this.txt_sum_net_amt = 0;
                    // this.txt_sum_vat_amt = 0;
                    // var net_amt = 0,
                    //     vat_amt = 0;
                    // this.dxg_data.forEach(function (item) {
                    //     net_amt += item.NET_AMT;
                    //     vat_amt += item.TAX_AMT;
                    // });
                    // this.txt_sum_net_amt = this._formatCurrency(Number(net_amt), '', '2');
                    // this.txt_sum_vat_amt = this._formatCurrency(Number(vat_amt), '', '2');
                    // this.txt_total = this.dxg_data.length;

                    break;
            }

        },
        DLG_POP(obj) {
            this.action_dlg = obj;
            switch (obj) {
                case "ACCOUNT":
                    this.$refs.accountDialog.dialogIsShow = true
                    break;
                case "CUSTOMER":
                    this.$refs.partnerDialog.dialogIsShow = true;
                    break;

            }

        },
        CallBack_DLG(item) {
            switch (this.action_dlg) {
                case "ACCOUNT":

                    this.txt_ACC_PK = `${item.PK}`;
                    this.txt_ACC_CD = `${item.AC_CD}`;
                    this.txt_ACC_NM = `${item.AC_CD} - ${item.AC_NM}`;
                    break;
                case "CUSTOMER":
                    this.txt_Customer_PK = `${item.PK}`;
                    this.txt_Customer_CD = `${item.BILL_TO_ID}`;
                    this.txt_Customer_NM = `${item.PARTNER_ID} - ${item.PARTNER_NAME}`;
                    break;
            }
        },
        onRowDblClick({rowType, data}) {
            if (rowType === "data") {
                // console.log(data)
                this.dxg_data = this.$refs.grid_data.getDataSource();
                this.currentSeq = data.SEQ
                this.seqArray = this.dxg_data.map(x => x.SEQ)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        onAfterLoad() { 
            this.dxg_data = this.$refs.grid_data.getDataSource();
            this.txt_sum_net_amt = 0;
            this.txt_sum_vat_amt = 0;
            var net_amt = 0,
                vat_amt = 0;
            this.dxg_data.forEach(function (item) {
                net_amt += item.NET_AMT;
                vat_amt += item.TAX_AMT;
            });
            this.txt_sum_net_amt = this._formatCurrency(Number(net_amt), '', '2');
            this.txt_sum_vat_amt = this._formatCurrency(Number(vat_amt), '', '2');
            this.txt_total = this.dxg_data.length;
        },
        async On_Print() {
            var report_info = this.cbo_ReportExcel.find(x => x.CODE == this.sel_ReportExcel);
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);

            var file_nm = report_info.VAL1 + "_" + report_info.CODE + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            var _P_RPT_FILE = report_info.VAL3;
            if (report_info.CODE == 'TT119' || report_info.CODE == 'TT156'  || report_info.CODE == 'TT80') {
                if (this.sel_VatType == "1") {
                    file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
                    url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
                    _P_RPT_FILE = report_info.VAL3;
                }
                if (this.sel_VatType == "2") {
                    file_nm = report_info.VAL4 + "_" + this.user.USER_ID + ".xlsx";
                    url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL4;
                    _P_RPT_FILE = report_info.VAL4;
                }
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: _P_RPT_FILE,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.sel_Company,
                P_DT_MONTH: this.dt_mmyy,
                P_VAT_TYPE: this.sel_VatType,
                P_TAX_RATE: this.sel_TaxRate,
                P_CURRENT_CCY: this.sel_Ccy,
                P_STATUS: this.sel_Status,
                P_CUST_PK: this.txt_Customer_PK,
                P_INVOICE_NO: this.txt_InvoiceNo,
                P_AC_CD: this.txt_ACC_CD,
                P_SEQ: this.txt_Seq,
                P_VOUCHER_NO: this.txt_VoucherNo,
                P_BALANCE: this.sel_Banlance,
                P_DT_FR: this.dt_from,
                P_DT_TO: this.dt_to,
                P_BIZ: this.lstBizPlace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1
            }];
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                this._ExcelSaveAs(result, file_nm);

            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        }

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
