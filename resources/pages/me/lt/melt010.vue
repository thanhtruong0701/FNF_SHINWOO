<!--=================================================================
[Form info: FG Lot Tracking]
[create][vng-154/dvg 2023.06.14] 
*********************Modify info********************** 

******************************************************
Notes: 
=====================================================================-->
<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<div>
    <!--===[B][layout]===-->
    <GwGridLayout dense flat colsPerRow="1" @callBackHeight="parentHeight = $event">
        <!-- left -->
        <GwGridLayout :colspan="cols_left" v-show="show_left" containerHeight="auto" child dense colsPerRow="1" @callBackHeight="childrenHeight = $event" eager>
            <!-- row 1 -->
            <BaseDatePicker colspan="4" start :label="$t('from')" v-model="dtFrom" />
            <BaseDatePicker colspan="4" start :label="$t('to')" v-model="dtTo" />
            <!-- row 3 -->
            <GwFlexBox colspan="4">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdM')" :disabled="isProcessing" />
            </GwFlexBox>
            <!-- row 5 -->
            <BaseGridView colspan="12" ref="grdProd" :autoresize="true" :max_height="grdMHeight" :header="grdMHeader" :sel_procedure="grdMSelProc" :filter_paras="grdMSelParam" @cellClick="CellClickgrdProd" />
        </GwGridLayout>
        <!-- right -->
        <GwGridLayout :colspan="12-cols_left" child dense containerHeight="auto" colsPerRow="1" @callBackHeight="childrenHeight = $event" eager>
            <!-- row 1 -->
            <GwFlexBox colspan="1">
                <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type="icon" @onclick="onClick('toggleLeft')" />
            </GwFlexBox>
            <GwFlexBox colspan="11" justify="end">
            </GwFlexBox>
            <!-- row 3 -->
            <BaseGridView colspan="12" ref="grdItemBOM" :autoresize="true" :max_height="grdItemBOMHeight" :header="grdItemBOMHeader" :sel_procedure="grdItemBOMSelProc" :filter_paras="grdItemBOMSelParam" />
            <!-- row 3 -->
            <BaseGridView colspan="12" ref="grdItemMAT" :autoresize="true" :max_height="grdItemMATHeight" :header="grdItemMATHeader" :sel_procedure="grdItemMATSelProc" :filter_paras="grdItemMATSelParam" />
        </GwGridLayout>
    </GwGridLayout>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
</div>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->
s

<script>
/*===[B][import components address]==================*/
/*===[E][import components address]==================*/
export default {
    /*===[B][props]===================*/
    props: {},
    /*===[B][components]===================*/
    components: {},
    /*===[B][data]=========================*/
    data: () => ({
        childrenHeight: 0,
        parentHeight: 0,
        btnIconType: "skip_prev",
        dtFrom: "",
        dtTo: "",
        selOption: "",
        txtSearchList: "",
        cols_left: 3,
        show_left: true,
        gwLoading: false,
        GROUP_KEY: 0
    }),
    /*===[B][created]======================*/
    async created() {
        // console.clear();
        this.initForm();
    },
    /*===[B][watch]========================*/
    watch: {},
    /*===[B][computed]======================*/
    computed: {
        /*==[combobox]==================================================*/
        cboOption() {
            let _cboOption = [{
                CODE: "LOT",
                NAME: this.$t("lot"),
            }, ];
            return _cboOption;
        },
        /*==[grid Left]==================================================*/
        grdMHeight() {
            let _grdMHeight = this._calculateHeight(this.childrenHeight, 90);
            return _grdMHeight;
        },
        grdMSelProc() {
            let _grdMSelProc = "LG_SEL_MELT010_FG_01";
            return _grdMSelProc;
        },
        grdMSelParam() {
            let _grdMSelParam = [
                this.dtFrom,
                this.dtTo,
                "",
                "",
                "",
                "",
                "",
                "",
                "",
            ];
            return _grdMSelParam;
        },
        grdMHeader() {
            let _grdMHeader = [{
                    dataField: "STOCK_DATE",
                    caption: this.$t("stock_date"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "STOCK_NO",
                    caption: this.$t("stock_no"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "IN_QTY",
                    caption: this.$t("in_qty"),
                    allowEditing: false,
                    width: "100",
                },
            ];
            return _grdMHeader;
        },
        /*==[grid detail BOM]==================================================*/
        grdItemBOMHeight() {
            let _grdItemBOMHeight = this._calculateHeight(this.childrenHeight, 30);
            return _grdItemBOMHeight;
        },
        grdItemBOMSelProc() {
            let _grdItemBOMSelProc = "LG_SEL_MELT010_FG_02";
            return _grdItemBOMSelProc;
        },
        grdItemBOMSelParam() {
            let _grdItemBOMSelParam = [this.GROUP_KEY, "", "", "", "", "", "", "", "", ""];
            return _grdItemBOMSelParam;
        },
        grdItemBOMHeader() { //TLG_IT_ITEM_PK_PROD, ITEM_PROD, PROD_IN_QTY, LOT_NO, TLG_IT_ITEM_PK_MIX_P2, ITEM_WIP2, LOT_RATE_WIP2, WIP2_QTY, TLG_IT_ITEM_PK_MIX, ITEM_WIP1, RATIO_WIP1, WIP1_QTY
            let _grdItemBOMHeader = [{
                    dataField: "ITEM_PROD",
                    caption: this.$t("item_prod"),
                    allowEditing: false,
                    width: "100",
                }, {
                    dataField: "LOT_NO",
                    caption: this.$t("lot_no"),
                    allowEditing: false,
                    width: "100",
                }, {
                    dataField: "PROD_IN_QTY",
                    caption: this.$t("prod_in_qty"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "ITEM_WIP2",
                    caption: this.$t("item_wip2"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "LOT_RATE_WIP2",
                    caption: this.$t("lot_rate_wip2"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "WIP2_QTY",
                    caption: this.$t("wip2_qty"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "ITEM_WIP1",
                    caption: this.$t("item_wip1"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "RATIO_WIP1",
                    caption: this.$t("ratio_wip1"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "WIP1_QTY",
                    caption: this.$t("wip1_qty"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "LOSS_RATE_MAT",
                    caption: this.$t("loss_rate_mat"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                }
            ];
            return _grdItemBOMHeader;
        },
        /*==[grid detail MAT]==================================================*/
        grdItemMATHeight() {
            let _grdItemMATHeight = this._calculateHeight(this.childrenHeight, 60);
            return _grdItemMATHeight;
        },
        grdItemMATSelProc() {
            let _grdItemMATSelProc = "LG_SEL_MELT010_FG_03";
            return _grdItemMATSelProc;
        },
        grdItemMATSelParam() {
            let _grdItemMATSelParam = [this.GROUP_KEY, "", "", "", "", "", "", "", "", ""];
            return _grdItemMATSelParam;
        },
        grdItemMATHeader() {
            let _grdItemMATHeader = [{
                    dataField: "ITEM_PROD",
                    caption: this.$t("item_prod"),
                    allowEditing: false,
                    width: "100",
                }, {
                    dataField: "LOT_NO",
                    caption: this.$t("lot_no"),
                    allowEditing: false,
                    width: "100",
                }, {
                    dataField: "PROD_IN_QTY",
                    caption: this.$t("prod_in_qty"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "ITEM_WIP2",
                    caption: this.$t("item_wip2"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "LOT_RATE_WIP2",
                    caption: this.$t("lot_rate_wip2"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "WIP2_QTY",
                    caption: this.$t("wip2_qty"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "ITEM_WIP1",
                    caption: this.$t("item_wip1"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "RATIO_WIP1",
                    caption: this.$t("ratio_wip1"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "WIP1_QTY",
                    caption: this.$t("wip1_qty"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                },
                {
                    dataField: "MIX_LOT",
                    caption: this.$t("mix_lot"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "ITEM_MAT",
                    caption: this.$t("item_mat"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "LOT_MAT",
                    caption: this.$t("lot_mat"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "MAT_QTY",
                    caption: this.$t("mat_qty"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "100",
                }
            ];
            return _grdItemMATHeader;
        },
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[B][init control]============*/
        async initForm() {},
        /*===[B][event button]============*/
        async onClick(_type, obj = "") {
            switch (_type) {
                case "toggleLeft":
                    if (this.show_left == true) {
                        this.show_left = false;
                        this.cols_left = 0;
                        this.btnIconType = "skip_next";
                    } else {
                        this.show_left = true;
                        this.cols_left = 3;
                        this.btnIconType = "skip_prev";
                    }
                    this.$refs.grdItemBOM.resizeColumns();
                    this.$refs.grdItemMAT.resizeColumns();
                    break;
                case "grdM":
                    await this._clearCache("N");
                    this.$refs.grdProd.loadData();
                    break;
                case "grdItemBOM":
                    await this._clearCache("N");
                    this.$refs.grdItemBOM.loadData();
                    break;
                case "grdItemMAT":
                    await this._clearCache("N");
                    this.$refs.grdItemMAT.loadData();
                    break;
                default:
                    break;
            }
        },
        /*===[B][event grid]==============*/
        async CellClickgrdProd({
            data
        }) {
            if (data) {
                this.GROUP_KEY = data.GROUP_KEY;
                this.$refs.grdItemBOM.loadData();
                this.$refs.grdItemMAT.loadData()
            }
        },
        async CellClickgrdBOM({
            data
        }) {
            if (data) {
                // this.GROUP_KEY = data.GROUP_KEY;
                // this.$refs.grdItemMAT.loadData()
            }
        },
        afterload() {

        },
        /*===[B][event dialog]============*/
        /*===[B][function]================*/
    },
};
</script> 
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
