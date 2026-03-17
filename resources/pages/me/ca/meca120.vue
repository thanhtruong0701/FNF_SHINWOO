<template>
<v-container fluid class="py-0 px-1" v-resize="onResize">
  <v-card>

    <v-row dense align="stretch" grdHeader01="space-between">
      <v-col cols="3">
        <v-card outlined>
          <v-row dense class="px-2 py-1">
            <v-col lg="8" cols="12">
              <BaseSelect item-value="PK" item-text="TEXT" :label="$t('work_proc')" :lstData="process_list" v-model="selected_process"></BaseSelect>
            </v-col>
            <v-col lg="4" cols="12">
              <div class="d-flex flex-column justify-center">
                <v-row justify="end">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch" />
                </v-row>
              </div>
            </v-col>
          </v-row>
          <v-row dense class="px-2 py-1">
            <v-col lg="8" cols="12">
              <BaseInput :label="$t('item')" v-model="item_name" />
            </v-col>

            <v-col lg="4" cols="12">
              <BaseSelect item-value="PK" item-text="TEXT" :label="$t('status')" :lstData="status_list" v-model="selected_status"></BaseSelect>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12">
              <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_MECA120_01_0_NOCACHE" select_mode="Single" :auto_load="false" :max_height="gridLeftHeight" @onRowPrepared="onRowPrepared" :filter_paras="[this.selected_process, this.work_date,this.work_date_to,this.item_name, this.selected_status]" @cellClick="OncellClickGridLeft" :header="[
                { dataField: 'SEQ', caption: $t('seq'), allowEditing: false, }, 
                { dataField: 'ITEM_CODE', caption: $t('item_code'), allowEditing: false, width: 100 }, 
                { dataField: 'ITEM_NAME', caption: $t('item_name'), allowEditing: false, width: 150 }, 
                { dataField: 'GOOD_QTY', caption: $t('good_qty'), allowEditing: false, formatFloat: 0 }, 
                { dataField: 'NG_QTY', caption: $t('defect_qty'), allowEditing: false, formatFloat: 0 }
              ]" />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col cols="9">
        <v-card outlined>
          <v-row dense class="px-2 py-1">
            <v-col lg="1" cols="12">
              <v-row class="mr-1">
                <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" />
              </v-row>
            </v-col>
            <v-col lg="4" cols="12">
              <BaseInput :label="$t('item_name')" v-model="item_name_show" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="reset" onlyIcon @onclick="onClearItem()" />
                </template>
              </BaseInput>
            </v-col>
            <v-col lg="2" cols="12">
              <BaseInput :label="$t('pallet_label')" v-model="pallet_bc_search" />
            </v-col>
            <v-col lg="2" cols="12">
              <BaseInput :label="$t('box_label')" v-model="box_bc_search" />
            </v-col>

            <v-col lg="3" cols="12">
              <div class="d-flex flex-column justify-center">
                <v-row justify="end">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch2" />
                </v-row>
              </div>
            </v-col>
          </v-row>
          <v-row class="px-3 py-0" align="center" justify="space-between">
            <v-tabs dark background-color="primary-gradient" class="mb-2" height="35" show-arrows v-model="selectedIndex01" slider-color="white" slider-size="5">
              <v-tab>{{ $t("summary_by_pallet_1") }} </v-tab>
              <v-tab>{{ $t("summary_by_pallet_2") }} </v-tab>
              <v-tab>{{ $t("detail_by_box") }} </v-tab>
            </v-tabs>
          </v-row>
          <v-row v-show="(selectedIndex01 == 2)" class="pt-0" align="center" justify="space-between">
            <v-col cols="12">
              <BaseGridView ref="grdDetail01" :header="grdHeader01" sel_procedure="LG_SEL_MECA120_01_1_NOCACHE" :multiselect="true" :headertype="1" :columnsresize="false" :showaggregates="true" :showstatusbar="true" selectionmode="checkbox" :autocheckbox="false" :fixselectionmode="'checkbox'" @setDataSource="onAfterLoad" :autoresize="false" :label-right="defect_label" :filter_paras="[this.selected_process, this.work_date,this.work_date_to,this.txtItemPK, this.selected_status, this.pallet_bc_search, this.box_bc_search]" :height="gridHeight" upd_procedure="" :editable="true" :update_paras="[]" />
            </v-col>
          </v-row>
          <v-row v-show="(selectedIndex01 == 0)" class="pt-0" align="center" justify="space-between">
            <v-col cols="12">
              <BaseGridView ref="grdDetail02" :header="grdHeader02" sel_procedure="LG_SEL_MECA120_02_1_NOCACHE" :multiselect="true" :headertype="1" :columnsresize="false" :showaggregates="true" :showstatusbar="true" selectionmode="checkbox" :autocheckbox="false" :fixselectionmode="'checkbox'" :autoresize="false" :filter_paras="[this.selected_process, this.work_date,this.work_date_to,this.txtItemPK, this.selected_status, this.pallet_bc_search, this.box_bc_search]" :height="gridHeight" upd_procedure="" :editable="true" :update_paras="[]" @cellDblClick="onDblClickCell" />
            </v-col>
          </v-row>
          <v-row v-show="(selectedIndex01 == 1)" class="pt-0" align="center" justify="space-between">
            <v-col cols="12">
              <BaseGridView ref="grdDetail03" :header="grdHeader03" sel_procedure="LG_SEL_MECA120_03_1_NOCACHE" :multiselect="true" :headertype="1" :columnsresize="false" :showaggregates="true" :showstatusbar="true" selectionmode="checkbox" :autocheckbox="false" :fixselectionmode="'checkbox'" :autoresize="false" :filter_paras="[this.selected_process, this.work_date,this.work_date_to,this.txtItemPK, this.selected_status, this.pallet_bc_search, this.box_bc_search]" :height="gridHeight" upd_procedure="" :editable="true" :update_paras="[]" @cellDblClick="onDblClickCell"/>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-card>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <dialogDetailByBox ref="dialogDetailByBox" :objSend="objSend"></dialogDetailByBox>

</v-container>
</template>


<script>
import moment from "moment";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import dialogDetailByBox from "@/pages/me/ca/meca120_popup_1";

export default {
  layout: "default",
  middleware: "user",
  components: {
    ConfirmDialog,
    dialogDetailByBox,
    AlertDialog
  },
  data: () => ({
    objSend: {
      WORK_PROCESS: '',
      WORK_DATE: '',
      TLG_IT_ITEM_PK: '',
      STATUS: '',
      PALLET_LABEL: '',
      BOX_LABEL: ''
    },
    process_list: null,
    selected_process: null,
    line_list: null,
    selected_line: null,
    shift_list: null,
    selected_shift: null,
    work_date: null,
    work_date_to: null,
    item_name: null,
    mold_id: null,
    box_bc: null,
    pk: null,
    defect: null,
    have_result: "N",
    selected_status: null,
    status_list: null,

    txtItemPK: null,
    item_name_show: null,

    pallet_bc_search: null,
    box_bc_search: null,
    start_time_from: null,
    start_time_to: null,

    set_line_list: null,
    selected_set_line: '',
    set_shift_list: null,
    selected_set_shift: '',
    set_work_date: null,

    set_emp_pk: '',
    set_emp_id: '',
    set_emp_name: '',

    timeout: null,
    debouncedInput: '',

    isShowRight: false,
    cols_right: 0,
    cols_left: 12,

    isScanYN: 0,
    lstScanBC: '',

    l_wp_casting_pk: 55,

    defect_label: "",
    txtCheckBox: 0,
    txtCheckQty: 0,

    isShowConfirm: false,
    isShowCancel: false,

    isShowHideCols: false,
    selectedIndex01: 0

  }),
  created() {

    this.getWorkProcess();
    //this.getShift();
    //this.status_list = [{PK: "", TEXT: this.$t('all')}, {PK: "1", TEXT: this.$t('save')}, {PK: "3", TEXT: this.$t('confirm')}, {PK: "4", TEXT: this.$t('prod_in')}, {PK: "2", TEXT: this.$t('cancel')}]
    this.status_list = [{
      PK: "",
      TEXT: this.$t('all')
    }, {
      PK: "3",
      TEXT: this.$t('confirm')
    }, {
      PK: "4",
      TEXT: this.$t('prod_in')
    }]
  },
  watch: {
    selected_process(param) {
      // this.$refs.grdDetail01.onClear();
      this.lstScanBC = '';
    },
    //   box_bc(val){
    //          if (this.timeout) 
    //   clearTimeout(this.timeout); 
    // this.timeout = setTimeout(() => {
    //      this.onScan()
    // }, 1000); // delay
    //    }
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

    gridHeight() {
      return this.formContainerHeight * 0.85;
    },
    gridLeftHeight() {
      return this.formContainerHeight * 0.8;
    },
    masterContainerHeight() {
      return this.formContainerHeight * 0.9;
    },

    grdHeader01() {
      // PK,LINE_NAME,WORK_SHIFT,ITEM_CODE,MOLD_NAME,TLG_MA_MOLD_CAVITY_PK,WI_QTY,BARCODE_NO,HHMM_FROM,HHMM_TO,PROD_QTY,GOOD_QTY,NG_QTY
      return [
      { field: "PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false },  
      { field: "ITEM_NAME", width: 250, title: this.$t("item_name"), alignment: "left", type: "text", visible: this.isShowHideCols, pinned: true }, 
      { field: "BARCODE_NO", width: 160, title: this.$t("barcode_no"), alignment: "left", type: "text", visible: true, pinned: true }, 
      { field: "ITEM_BC", width: 120, title: this.$t("pallet_id"), alignment: "left", visible: this.isShowHideCols, pinned: true }, 
      { field: "LOCATION_NAME", width: 120, title: this.$t("rack_location"), alignment: "left", visible: this.isShowHideCols, pinned: true }, 
      { field: "LINE_ID", width: 50, title: this.$t("line_id"), alignment: "left", type: "text", pinned: true }, 
      { field: "CAVITY_CODE", width: 60, title: this.$t("cav_code"), alignment: "left", type: "text", }, 
      { field: "EMP_NAME", width: 140, title: this.$t("emp_name"), alignment: "left", type: "text", },  
      { field: "HHMM_FROM", width: 80, title: this.$t("start_time"), alignment: "center", type: "time", cellclassname: () => { return "sum2"; }, allowEditing: true, }, 
      { field: "HHMM_TO", width: 80, title: this.$t("end_time"), alignment: "center", type: "time", cellclassname: () => { return "sum3"; }, allowEditing: true, }, 
      { field: "BARCODE_QTY", width: 100, title: this.$t("qty_per_box"), alignment: "left", type: "number", summaryType: 'sum' }, 
      { field: "PROD_QTY", width: 100, title: this.$t("production_qty"), alignment: "left", type: "number", allowEditing: true, summaryType: 'sum' }, 
      { field: "GOOD_QTY", width: 100, title: this.$t("good_qty"), alignment: "left", type: "number", allowEditing: true, summaryType: 'sum' }, 
      { field: "NG_QTY", width: 100, title: this.$t("defect_qty"), alignment: "left", type: "number", allowEditing: false, summaryType: 'sum' }, 
      { field: "STATUS", width: 150, title: this.$t("status"), alignment: "left", visible: false }, 
      { field: "STATUS_NM", width: 100, title: this.$t("status"), alignment: "center", allowEditing: false, }, 
      { field: "MOD_BY", width: 180, title: this.$t("mod_by"), alignment: "left", visible: true }, 
      { field: "WORK_DT", width: 110, title: this.$t("work_date"), alignment: "center", type: "date", allowEditing: true, }, 
      { field: "WORK_SHIFT", width: 70, title: this.$t("work_shift"), alignment: "center", type: "text", allowEditing: true, lookup: { dataSource: this.set_shift_list, displayExpr: 'TEXT', valueExpr: 'CODE' } }, 
      { field: "ITEM_CODE", width: 100, title: this.$t("item_code"), alignment: "left", type: "text" }, 
      { field: "MOLD_CODE", width: 100, title: this.$t("mold_id"), alignment: "left", type: "text", },  
      { field: "WI_QTY", width: 60, title: this.$t("wi_qty"), alignment: "left", type: "number", },  
      { field: "TLG_IT_ITEM_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "TLG_PB_WORK_PROCESS_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "TLG_PB_LINE_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "TLG_ROUTING_ITEM_D_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "P_TLG_ROUTING_WI_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false },  
      { field: "PARENT_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "THR_EMP_PK_03", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }
      ];
    },

    grdHeader02() {
      // PK,LINE_NAME,WORK_SHIFT,ITEM_CODE,MOLD_NAME,TLG_MA_MOLD_CAVITY_PK,WI_QTY,BARCODE_NO,HHMM_FROM,HHMM_TO,PROD_QTY,GOOD_QTY,NG_QTY
      return [
      { field: "TLG_IT_ITEM_PK", title: this.$t("TLG_IT_ITEM_PK"), visible:false }, 
      { field: "ITEM_NAME", width: 250, title: this.$t("item_name"), alignment: "left", type: "text", pinned: true }, 
      { field: "ITEM_BC", width: 120, title: this.$t("pallet_id"), alignment: "left", pinned: true }, 
      { field: "LOCATION_NAME", width: 120, title: this.$t("rack_location"), alignment: "left", pinned: true }, 
      { field: "LINE_ID", width: 50, title: this.$t("line_id"), alignment: "left", type: "text", pinned: true },
      { field: "EMP_NAME", width: 140, title: this.$t("emp_name"), alignment: "left", type: "text" }, 
      { field: "PROD_QTY", width: 100, title: this.$t("production_qty"), alignment: "left", type: "number", allowEditing: false, summaryType: 'sum' }, 
      { field: "GOOD_QTY", width: 100, title: this.$t("good_qty"), alignment: "left", type: "number", allowEditing: false, summaryType: 'sum' }, 
      { field: "NG_QTY", width: 100, title: this.$t("defect_qty"), alignment: "left", type: "number", allowEditing: false, summaryType: 'sum' }, 
      { field: "WORK_DT", width: 110, title: this.$t("work_date"), alignment: "center", type: "date", allowEditing: false, }, 
      { field: "WORK_SHIFT", width: 70, title: this.$t("work_shift"), alignment: "center", type: "text", allowEditing: false, lookup: { dataSource: this.set_shift_list, displayExpr: 'TEXT', valueExpr: 'CODE' } }, 
      { field: "ITEM_CODE", width: 100, title: this.$t("item_code"), alignment: "left", type: "text" },  { field: "WI_QTY", width: 60, title: this.$t("wi_qty"), alignment: "left", type: "number", }
      ];
    },

    grdHeader03() {
      // PK,LINE_NAME,WORK_SHIFT,ITEM_CODE,MOLD_NAME,TLG_MA_MOLD_CAVITY_PK,WI_QTY,BARCODE_NO,HHMM_FROM,HHMM_TO,PROD_QTY,GOOD_QTY,NG_QTY
      return [
      { field: "TLG_IT_ITEM_PK", title: this.$t("TLG_IT_ITEM_PK"), visible:false }, 
      { field: "ITEM_CODE", width: 100, title: this.$t("item_code"), alignment: "left", type: "text" }, 
      { field: "ITEM_NAME", width: 250, title: this.$t("item_name"), alignment: "left", type: "text" }, 
      { field: "ITEM_BC", width: 120, title: this.$t("pallet_id"), alignment: "left" }, 
      { field: "PROD_QTY", width: 100, title: this.$t("production_qty"), alignment: "left", type: "number", allowEditing: false, summaryType: 'sum' }, 
      { field: "GOOD_QTY", width: 100, title: this.$t("good_qty"), alignment: "left", type: "number", allowEditing: false, summaryType: 'sum' }, 
      { field: "NG_QTY", width: 100, title: this.$t("defect_qty"), alignment: "left", type: "number", allowEditing: false, summaryType: 'sum' },

      ];
    },

  },
  mounted() {
    $(".clsRight").hide()
  },

  methods: {
    onDblClickCell(cell){
      // [this.selected_process, this.work_date,this.work_date_to,this.txtItemPK, this.selected_status, this.pallet_bc_search, this.box_bc_search]
      this.objSend = {
        WORK_PROCESS: this.selected_process,
        WORK_DATE: this.work_date,
        TLG_IT_ITEM_PK: cell.data.TLG_IT_ITEM_PK, // this.txtItemPK,
        STATUS: this.selected_status,
        PALLET_LABEL: cell.data.ITEM_BC, // this.pallet_bc_search
        BOX_LABEL: this.box_bc_search
      }
      this.$refs.dialogDetailByBox.dialogIsShow = true
    },
    onShowHideCols() {
      this.isShowHideCols = !this.isShowHideCols;
      //this.$refs.grdDetail01.reRender();
    },

    onClearItem() {
      this.txtItemPK = null;
      this.item_name_show = null;
    },
    OncellClickGridLeft(e) {

      if (this._hasValue(e.data.PK)) {
        this.txtItemPK = e.data.PK;
        this.item_name_show = e.data.ITEM_CODE + " - " + e.data.ITEM_NAME;
        this.onSearch2();
      } else {
        this.$refs.grdDetail01.Clear();
      }

    },

    onRowPrepared(e) {
      if (e.rowType === "data") {
        if (e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },

    onAfterLoad() {
      //this.defect_label = this.$refs.grdDetail01.getDataSource().length;
      // let dataSource = this.$refs.grdDetail01.getDataSource();
      // let defect_rows = 0;
      // for (let i = 0; i < dataSource.length; i++)
      // {
      //   if ( Number(dataSource[i].NG_QTY) > 0)
      //   {
      //     defect_rows = defect_rows + 1;
      //   }
      // }
      // this.defect_label = 'Defects: ' + defect_rows + '   ';
    },

    // cellChanged(args, rowData) {},

    // async onCellClick({
    //   column,
    //   data,
    //   rowIndex,
    //   rowType
    // }) {},

    // async onCellDblClick({
    //   column,
    //   data,
    //   rowIndex,
    //   rowType
    // }) {
    // },

    async onSearch() {
      //this.isScanYN = 0;       
      //this.lstScanBC = '',
      this.$refs.grdSearch.loadData();

    },

    async onSearch2() {
      //this.isScanYN = 0;   
      // if (this._hasValue(this.txtItemPK))
      // {
      await this.$nextTick();
      if (this.selectedIndex01 === 2) {
        this.$refs.grdDetail01.loadData();
      } else 
      if (this.selectedIndex01 === 0) {
        this.$refs.grdDetail02.loadData();
      } else if (this.selectedIndex01 === 1) {
        this.$refs.grdDetail03.loadData();
      }
      //}          
    },

    async onScan(event) {
      // event.preventDefault()
      //console.log("onscan")
      if (this.box_bc != "" && this.box_bc != null) {
        //let hh=new Date().getHours();
        //let mm=new Date().getMinutes();
        if (!this._hasValue(this.lstScanBC)) {
          this.lstScanBC = this.box_bc;
        } else {
          this.lstScanBC = this.lstScanBC + '/' + this.box_bc;
        }
        this.onConfirmBC(this.box_bc);
        // let result = await this._callProcedure("MES_UPD_MEPD030_BARCODE_SCAN",[this.box_bc,this.selected_process,this.selected_set_line, this.work_date, this.lstScanBC]);
        // //this.onSearch()
        // if(result)
        // {
        //   if (this.isScanYN == 0)
        //   {
        //     this.isScanYN = 1;
        //     this.$refs.grdDetail01.onClear();
        //   }    

        //   console.log('a',result);
        //   //this.$refs.grdDetail01.onAdd(result[0]);               
        //   this.$refs.grdDetail01.setDataSource(result);
        // }

        // this.box_bc=null;
        // this.$refs.barcode.focus();
      }

    },

    async onConfirmBC(barcode) {

      const dso = {
        type: "process",
        updpro: "mes_upd_mepd030_barcode_scan",
        para: [barcode, this.selected_process, this.selected_set_line, this.set_work_date, this.selected_set_shift, this.set_emp_pk, this.lstScanBC],
      };
      let result = await this._dsoCall(dso, 'confirm', false, true);
      if (result) {
        if (this.isScanYN == 0) {
          this.isScanYN = 1;
          this.$refs.grdDetail01.onClear();
        }
        this.$refs.grdDetail01.setDataSource(result);
        //this.showNotification("success","Information", this.$t(result[0].RTN_MESS));

      }
      this.box_bc = null;
      this.$refs.barcode.focus();
    },

    async getWorkProcess() {
      let workProcessData = await this._callProcedure("GSF20_LG_SEL_WORK_PROCESS_01");
      this.process_list = workProcessData
      //  this.selected_process.unshift({ PK:'', TEXT:this.$t("select_all") });
      this.selected_process = workProcessData[1].PK
      //  this.getLine(workProcessData[1].PK)
    },
    async getLine(process_pk) {
      let lineData = await this._callProcedure("GSF20_LG_SEL_LINE_BY_WP", [process_pk]);

      this.set_line_list = [...lineData];
      this.selected_set_line = this.set_line_list[0].PK;
      this.line_list = [...lineData];
      this.line_list.unshift({
        PK: '',
        TEXT: this.$t("select_all")
      });
      this.selected_line = this.line_list[0].PK;

    },
    async getShift() {
      let shiftData = await this._callProcedure("GSF20_LG_SYS_SEL_WORKSHIFT");
      this.set_shift_list = [...shiftData];
      this.shift_list = shiftData;
      this.shift_list.unshift({
        CODE: '',
        TEXT: this.$t("select_all")
      });
      this.selected_shift = shiftData[0].CODE;

    },
    onShowRight() {
      $(".clsRight").show()
      if (this.windowWidth > 1919) {
        this.cols_left = 9
        this.cols_right = 3
        //      this.$nextTick(()=>{
        // this.$refs.grdDetail01.resizeColumns()
        // })
      } else {
        this.cols_left = 8
        this.cols_right = 4
        //    this.$nextTick(()=>{
        // this.$refs.grdDetail01.resizeColumns()
        // })
      }
    },
    onHideRight() {
      $(".clsRight").hide()

      this.cols_left = 12
      // this.$nextTick(()=>{
      // this.$refs.grdDetail01.resizeColumns()
      // })

    }
  },
};
</script>

<style>
 .sum1 {
   background-color: #f8ed52 !important;
 }

 .sum2 {
   background-color: #52f8ea70 !important;
 }

 .sum3 {
   background-color: #7AA0FF !important;
 }

 .sum4 {
   background-color: #ff7a908e !important;
 }
</style>
