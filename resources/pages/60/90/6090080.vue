<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                     <v-col cols="1">
                        <BaseSelect :label="$t('biz_center')" v-model="sel_BizCenter" :lstData="cbo_BizCenter" item-text="NAME" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default month :label="$t('month')" v-model="dt_Month" />
                    </v-col> 
                    <v-col cols="2">
                        <BaseInput :label="$t('PL')" v-model="txt_PLCd" @dblClick="$refs.refPLCenter.dialogIsShow = true">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.refPLCenter.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_PLCd=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col> 
                    <v-col cols="2">
                        <BaseInput :label="$t('item')" v-model="txt_Item" />
                    </v-col>
                    <v-col cols="1">
                        <div class="d-flex">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('SEARCH')" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClick('PRINT')" />
                        </div>
                    </v-col>
                </v-row>
                <v-row dense class="pl-2 pr-2 pb-1">
                   
                    
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense class="pa-1">
        <v-col cols="12" class="pa-1">
            <BaseGridView ref="grdData" :header="grdHeader" select_mode="Single" :max_height="limitHeight" @is_process="isProcessing=$event" 
            sel_procedure="AC_SEL_6090080_01_NOCACHE" :filter_paras="[sel_Company, sel_BizPlace, dt_Month,  txt_Item, sel_BizCenter, txt_PLCd]"
            @cellDblClick="onCellDblClick" />
        </v-col>
    </v-row>
    <v-dialog id="dlg_detail" max-width="600" v-model="dlg_detail">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>
                    <h5>{{$t("external_payment_confirm")}}</h5>
                </span>
                <v-spacer></v-spacer>
            </v-card-title>
            <v-card-text>
                <v-container class="pa-1">
                    <v-row dense class="pt-3">
                        <v-col cols="12"  >
                            <BaseGridView ref="grdDetail" :header="[ 
                               {  dataField: 'ITEM_CODE', caption: this.$t('mat_code'),  allowEditing: false, width:100 },
                                {  dataField: 'ITEM_NAME', caption: this.$t('mat_name'),  allowEditing: false, width:100 },
                                 {  dataField: 'UOM', caption: this.$t('uom'),  allowEditing: false, width:100 },
                                 {  dataField: 'MAT_INQTY', caption: this.$t('mat_inqty'),  allowEditing: false, width:100 },
                                 {  dataField: 'CONS_QTY', caption: this.$t('cons_qty'),  allowEditing: false, width:100 },
                                 {  dataField: 'MAT_UNI_PRICE', caption: this.$t('mat_uni_price'),  allowEditing: false, width:100 },
                                 {  dataField: 'CONSUM', caption: this.$t('consum'),  allowEditing: false, width:100 },
                                 ]" 
                            select_mode="Single" :max_height="550" @is_process="isProcessing=$event"  
                            sel_procedure="AC_SEL_6090050_02_NOCACHE" :filter_paras="[swh_pk, swh_type]"  />
                        </v-col>
                    </v-row>
                </v-container>
            </v-card-text>
        </v-card>
    </v-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <cost-center-n-dialog ref="refPLCenter" :companyPK="sel_Company" :bizPlace="sel_BizPlace" @returnData="callBackPLCenter"></cost-center-n-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
        CostCenterNDialog: () => import("@/components/dialog/CostCenterNDialog"),
    },
    /*############### data ##########################*/
    data: () =>
        ({
            cbo_Company: [],
            sel_Company: "",
            dt_Month: "",
            txt_WipRatio: "",
            txt_Item: "",
            txt_PLCd: "",
            sel_Report: "",
            cbo_Report: [],
            cbo_BizPlace: [],
            sel_BizPlace: "",
            cbo_BizCenter: [],
            sel_BizCenter: "",
            grdHeader: [],
            dlg_detail: false,
            swh_type:"",
            swh_pk:"",
        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList(); 
        this.GetHeader();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode("BIZ_PLACE");
                this.getCommonCode("REPORT");
                this.getCommonCode("BIZCENTER");
            }
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 220
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
            } else {
                this.cbo_Company = [];
            }
        },
        async getCommonCode(obj) {
            var Param = [],
                dso = {};;
            switch (obj) {
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "BIZCENTER":
                    dso = {
                        type: 'list',
                        selpro: 'AC_SEL_BIZ_BY_COMPANY',
                        para: [this.sel_Company]
                    };
                    break; 
                case "REPORT":
                    this.Param = "ACBG0211";
                    break;
            }
            const result = (obj == 'BIZ_PLACE' || obj == 'BIZCENTER' || obj == 'HEADER') ? await this._dsoCall(dso, "select", false) : await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "REPORT":
                        this.cbo_Report = result;
                        break; 
                    case "BIZCENTER":
                        this.cbo_BizCenter = result;
                        break;

                }
            }
        },
        onClick(obj) {
            switch (obj) {
                case "SEARCH":
                    this.$refs.grdData.loadData();
                    break;
            }
        },
        callBackPLCenter(item) {
            this.txt_PLCd = item.CODE;
        },
        GetHeader(arr = []) {  
            // console.log('vng-154-dvg^_^: > file: 6090050.vue > line 230 > GetHeader > arr', arr); 
            //PK, PL_CD, PL_NM, ITEM_CODE, ITEM_NAME, UOM, OUTPUT_QTY, CONS_AMT, PRO_UNIT_COST, MAT_AMT, MAT_UNIT_COST, MAT_RATIO, SUB_TOTAL, SUB_UNIT_COST, SUB_RATIO
            var obj = [{  dataField: 'PL_CD', caption: this.$t('pl_cd'), allowEditing: false, width:80 },
                {  dataField: 'PL_NM', caption: this.$t('pl_nm'),  allowEditing: false, width:100 },
                {  dataField: 'ITEM_CODE',  caption: this.$t('item_code'), allowEditing: false, width:80 },
                {  dataField: 'ITEM_NAME', caption: this.$t('item_name'),  allowEditing: false, width:100 },
                {  dataField: 'UOM', caption: this.$t('oum'), allowEditing: false, width:50 },
                {  dataField: 'OUTPUT_QTY', caption: this.$t('pro_qty'), allowEditing: false, width:80 },
                {  dataField: 'OUTPUT_AMT', caption: this.$t('pro_amt'), allowEditing: false, width:80 },
                {  dataField: 'PRICE', caption: this.$t('unit_cost'),  allowEditing: false, width:80 },
                {  dataField: 'GENERAL_COST', caption: this.$t('general_cost'), allowEditing: false, width:80 },
                {  dataField: 'MAT_COST', caption: this.$t('mat_cost'), allowEditing: false, width:80 },
                {  dataField: 'MAT_ITEM_CODE', caption: this.$t('mat_item_code'),  allowEditing: false, width:80 },
                {  dataField: 'MAT_ITEM_NAME', caption: this.$t('mat_item_name'), allowEditing: false, width:80 },
                {  dataField: 'MAT_UOM', caption: this.$t('mat_uom'), allowEditing: false, width:80 },
                {  dataField: 'ST_CONS_QTY', caption: this.$t('st_cons_qty'),  allowEditing: false, width:80 },
                {  dataField: 'IN_QTY', caption: this.$t('mat_in_qty'),  allowEditing: false, width:80 },
                {  dataField: 'IN_AMT', caption: this.$t('mat_in_amt'),  allowEditing: false, width:80 },
                {  dataField: 'WH_NAME', caption: this.$t('wh_name'),  allowEditing: false, width:80 },
            ];
             
            this.grdHeader = obj;
            return this.grdHeader;
        } ,
        onCellDblClick(row) {
            // console.log('vng-154-dvg^_^: > file: 6090050.vue > line 262 > onCellDblClick > data', data);
            //console.log(data);
            if(row.rowType === "data") {   
                if (row.column.dataField === "MAT_AMT" || row.column.dataField === "MAT_UNIT_COST" || row.column.dataField === "MAT_RATIO") {
                    this.swh_type="MAT";
                }
                if (row.column.dataField === "SUB_TOTAL" || row.column.dataField === "SUB_UNIT_COST" || row.column.dataField === "SUB_RATIO") {
                    this.swh_type="WIP";
                } 
                if (this.swh_type!="")
                {   
                    this.swh_pk = row.data.PK;
                    this.dlg_detail = true;
                    this.$refs.grdDetail.loadData();
                } 
            }
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
