<template>
  <v-container fluid v-resize="onResize" class="pa-0">
    <v-row dense>
      <v-col md="3">
        <v-row dense class="px-2 py-1">
          <v-col md="6">
            <BaseDatePicker null v-model="map_date_from" start :label="$t('map_date_from')" />
          </v-col>
          <v-col md="6">
            <BaseDatePicker null v-model="map_date_to" default :label="$t('map_date_to')" />
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('item')" v-model="item_name" />
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('barcode')" v-model="barcode" />
          </v-col>
          <v-col md="12" class="d-flex justify-end">
            <BaseButton icon_type="search" @onclick="$refs.grdMaster.loadData()" />
          </v-col>
          <v-col md="12">
            <DataGridView ref="grdMaster" select_mode="Single" :auto_load="true" :max_height="heightGrdDetail03" @cellClick="onCellClickMaster" sel_procedure="LG_SEL_MEPD070_M_NOCACHE" :filter_paras="[ map_date_from, map_date_to, item_name, barcode, ]" :header="headerLeft" />
          </v-col>
        </v-row>
      </v-col>
      <v-col md="9">
        <v-row dense>
          <v-col md="11">
            <v-row dense>
              <v-col md="5">
                <BaseInput :label="$t('deli_to_name')" v-model="txtDeliToName" readonly :placeholder="$t('doubleclick_to_get_data')" @dblClick="deliToName">
                  <template v-slot:append>
                    <BaseButton icon_type="reset" onlyIcon @onclick="clearDeliToName" />
                    <BaseButton icon_type="find" onlyIcon @onclick="deliToName" />
                  </template>
                </BaseInput>
              </v-col>
              <v-col md="2">
                <v-text-field ref="txtParam2" v-model="txtParam2" @keypress.enter="onScanPallet('3')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('param_1')" />
              </v-col>
              <!-- <v-col md="2">
                <v-text-field ref="txtParam2" v-model="txtParam1" @keypress.enter="onScanPallet('3')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('param_1')" />
              </v-col>
              <v-col md="2">
                <v-text-field ref="txtParam2" v-model="txtParam3" @keypress.enter="onScanPallet('3')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('param_1')" />
              </v-col> -->
              <v-col md="1" class="d-flex justify-end">
                <BaseButton icon_type="set" :btn_text="$t('scan')" @onclick="onScanPallet('3')" />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="12">
            <DataGridView ref="grdDetail01" select_mode="Single" :auto_load="true" :max_height="grdHeight11" @setDataSource="onAfterLoad1" @cellClickData="onCellClickGrdSearch" sel_procedure="LG_SEL_MEPD070_02_NOCACHE" :filter_paras="[buyerYN, txtBuyerBoxBarcode1]" :header="headerRight1" />
          </v-col>
        </v-row>
        <v-row dense v-show="lengthGrd01>=2">
          <v-col md="12">
            <DataGridView ref="grdDetail02" select_mode="Single" :auto_load="true" :max_height="grdHeight11" @setDataSource="onAfterLoad2" @cellClickData="onCellClickGrdSearch" sel_procedure="LG_SEL_MEPD070_02_NOCACHE" :filter_paras="[buyerYN, txtBuyerBoxBarcode2]" :header="headerRight1" />
          </v-col>
        </v-row>
        <v-row dense v-show="lengthGrd01>=3">
          <v-col md="12">
            <DataGridView ref="grdDetail03" select_mode="Single" :auto_load="true" :max_height="grdHeight11" @setDataSource="onAfterLoad3" @cellClickData="onCellClickGrdSearch" sel_procedure="LG_SEL_MEPD070_02_NOCACHE" :filter_paras="[buyerYN, txtBuyerBoxBarcode3]" :header="headerRight1" />
          </v-col>
        </v-row>
  
        <!-- <v-row align="center" no-gutters class="pt-2">
          <BaseGridView ref="grdCasting" :editable="true" :selectionmode="'singlerow'" :headertype="1" :height="grdHeight12" :showaggregates="false" :showstatusbar="false" :statusbarheight="120" :header="castingHeader" sel_procedure="mes_sel_meca010_casting_toyo" :filter_paras="[from_date, to_date, selectedLine]"></BaseGridView>
        </v-row> -->
      </v-col>
    </v-row>
    <CancelPalletConfirmDialog ref="refCancelPalletConfirm" :dialogInfo="[$t('do_you_want_cancel_pallet'), 'warning']" @onConfirm="onCancelPallet()" />
    <DeleteMapConfirmDialog ref="refDeleteMapConfirm" :dialogInfo="[$t('do_you_want_delete_map'), 'warning']" @onConfirm="onDeleteMap()" />
    <EmployeeDialog ref="refEmployeeDialog" @callBackData="callBackEmployee" :multiSelectMode="false" />
    <PartnerDialog ref="delitoDialog" @callBackData="callBackPartner" />
  </v-container>
  </template>
  
  <script>
  export default {
    name: "pallet-creation-dialog",
    components: {
      CancelPalletConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
      DeleteMapConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
      EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
      EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
      PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    },
  
    props: {},
  
    data: () => ({
      lengthGrd01: 0,
      buyerYN: 'N',
      headerLeft: [],
      headerRight1: [],
      // process_list: [],
      // line_list: [],
      grdHeight11: 100,
      grdHeight12: 100,
      rowHeight00: 28,
      grdHeight00: 30,
      shift_list: [],
      status_list: [],
  
      // selected_process: null,
      // selected_line: null,
      map_date_from: null,
      map_date_to: null,
      selected_shift: null,
      item_name: null,
      mold_id: null,
      selected_status: null,
      barcode: null,
  
      txtBuyerBoxBarcode1: null,
      txtBuyerBoxBarcode2: null,
      txtBuyerBoxBarcode3: null,
      txtBuyerBarcode: null,
      empName: null,
      empPK: null,
      palletPK: null,
      palletNo: "-",
      itemInfo: "-",
      status: "",
      customer: "",
      sopoNo: "-",
      boxQty: 0,
      boxGoodsQty: 0,
      scanningQty: 0,
      scanningGoodsQty: 0,
  
      from_date: '',
      to_date: '',
      selectedLine: '',
      castingHeader: [],
  
      mapDate: '',
  
      txtRandPointID: 0, //1660386528576682,
      txtRandExecKey: 0,
  
      mapDateFrom: '',
      mapDateTo: '',
      customer_name: '',
      searchNo: '',
      worker_name: '',
      item_name: '',
      processing_box: '',
      buyer_box: '',
  
      txtDeliToName: '',
      txtDeliToPK: 0,
      txtParam1: '',
      txtParam2: '',
      txtParam3: '',
    }),
    async created() {
      this.createHeader();
      this.empPK = this.user.THR_ABEMP_PK;
      this.empName = this.user.THR_ABEMP_PK ? this.user.USER_NAME : "";
  
      // this.getWorkProcess();
      this.getShift();
      this.status_list = [
        { PK: "", TEXT: this.$t('all') },
        { PK: "1", TEXT: this.$t('save') },
        { PK: "3", TEXT: this.$t('confirm') },
        { PK: "4", TEXT: this.$t('prod_in') },
        { PK: "2", TEXT: this.$t('cancel') }
      ];
      this.grdHeight11 = this.heightGrdDetail01;
      this.grdHeight12 = this.heightGrdDetail02;
    },
  
    mounted() {
    },
  
    computed: {
      user() {
        return this.$store.getters["auth/user"];
      },
      heightGrdDetail01() {
        return this.windowHeight * 0.25;
      },
      heightGrdDetail02() {
        return this.windowHeight * 0.4;
      },
      heightGrdDetail03() {
        return this.windowHeight * 0.6;
      },
    },
  
    methods: {
      async processBC01(){
        // LG_MPOS_PRO_UPLOAD_03_CHECK_BC
        const dso1 = {
          type: "list",
          selpro: "LG_MPOS_PRO_UPLOAD_03_CHECK_BC",
          para: [this.txtDeliToPK, this.txtParam2, this.map_date_from, this.map_date_to]
        };
        const res1 = await this._dsoCall(dso1, "select", false);
        if (res1) {
          if(res1.length>0){
            this.txtBuyerBoxBarcode1 = res1[0].ITEM_BC
            this.$refs.grdDetail01.loadData()
            if(res1.length>=2) {this.txtBuyerBoxBarcode2 = res1[1].ITEM_BC; this.$refs.grdDetail02.loadData();}
            if(res1.length>=3) {this.txtBuyerBoxBarcode3 = res1[2].ITEM_BC; this.$refs.grdDetail03.loadData();}
          }
        }
      },
      async createHeader() {
        this.castingHeader = [
          { title: "machine_id", field: "machine_id", alignment: "center" },
          { title: "date_input", field: "date_input", width: 200, alignment: "center", },
          { title: "cycle_shot", field: "cycle_shot" },
          { title: "v_1st", field: "v_1st", format: "###,###,###.###", },
          { title: "v_2nd", field: "v_2nd", format: "###,###,###.###", },
          { title: "v_3rd", field: "v_3rd", format: "###,###,###.###", },
          { title: "high_speed_shot", field: "high_speed_shot", format: "###,###,###.###", },
          { title: "max_shot_speed", field: "max_shot_speed", format: "###,###,###.###", },
          { title: "cylinder_press", field: "cylinder_press", format: "###,###,###.###", },
          { title: "cast_press", field: "cast_press", format: "###,###,###.###", },
          { title: "biscuit_thickness", field: "biscuit_thickness", format: "###,###,###.###", },
          { title: "lock_g", field: "lock_g", format: "###,###,###.###", },
          { title: "low_speed_time", field: "low_speed_time", format: "###,###,###.###", },
          { title: "high_speed_shot_time", field: "high_speed_shot_time", format: "###,###,###.###", },
          { title: "h_speed_rise_up", field: "h_speed_rise_up", format: "###,###,###.###", },
          { title: "int_s_p_rise_up", field: "int_s_p_rise_up", format: "###,###,###.###", },
          { title: "cycle_time", field: "cycle_time", format: "###,###,###.###", },
          { title: "low_speed_stroke", field: "low_speed_stroke", format: "###,###,###.###", },
          { title: "high_speed_stroke", field: "high_speed_stroke", format: "###,###,###.###", },
          { title: "total_stroke", field: "total_stroke", format: "###,###,###.###", },
          { title: "low_speed_shot", field: "low_speed_shot", format: "###,###,###.###", },
          { title: "v_reject", field: "v_reject" },
          { title: "v_start", field: "v_start" }
        ];
        this.headerLeft = [
          { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
          { dataField: 'ITEM_TYPE', caption: this.$t('item_type'), allowEditing: false },
          { dataField: 'BUYER_ITEM_BC', caption: this.$t('barcode'), allowEditing: false },
          { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
          { dataField: 'MAP_DATE', caption: this.$t('date'), allowEditing: false },
        ]
        this.headerRight1 = [
          { dataField: 'PK', caption: this.$t('pk'), allowEditing: false, alignment: 'center', visible: false },
          { dataField: 'SEQ', caption: this.$t('level'), allowEditing: false },
          { dataField: 'WP_NAME', caption: this.$t('prod_process'), allowEditing: false },
          { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
          { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
          { dataField: 'ITEM_TYPE', caption: this.$t('item_type'), allowEditing: false, alignment: 'center', },
          { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, alignment: 'center', },
          { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, alignment: 'center', },
          { dataField: 'ITEM_BC', caption: this.$t('box_no_pallet_no'), allowEditing: false, alignment: 'center', },
          { dataField: 'RESULT_QTY', caption: this.$t('result_qty'), allowEditing: false, dataType: 'number', formatFloat: 0, width: 80 },
          { dataField: 'CONS_QTY', caption: this.$t('cons_qty'), allowEditing: false, dataType: 'number', formatFloat: 0, width: 80 },
          { dataField: 'LINE_NAME', caption: this.$t('line_name '), allowEditing: false },
          { dataField: 'WORK_DT', caption: this.$t('work_dt'), allowEditing: false, alignment: 'center', dataType: 'date' },
          { dataField: 'PROD_TIME', caption: this.$t('prod_time'), allowEditing: false, alignment: 'center' },
          { dataField: 'CHARGER_NM', caption: this.$t('charger_nm'), allowEditing: false, alignment: 'center' },
          { dataField: 'CASTING_YN', caption: this.$t('casting_yn '), allowEditing: false, visible: false },
          { dataField: 'FROM_TIME', caption: this.$t('from_time '), allowEditing: false, visible: false },
          { dataField: 'TO_TIME', caption: this.$t('to_time '), allowEditing: false, visible: false },
          { dataField: 'LINE_ID', caption: this.$t('line_id '), allowEditing: false, visible: false },
        ]
      },
  
      onSearch02() {
        this.$refs.grdChecking01.loadData();
      },
      onDelete02() {
        if (this.$refs.grdChecking01.getSelectRowsData().length == 0) {
          this.$refs.alertDialog.showAlert("warning", "warning", "pls_choose_one_detail_to_delete");
          return;
        } else {
          this.$refs.refDeleteMapConfirm.dialogIsShow = true;
        }
  
      },
  
      async onScanPallet(scan_type) {
        if (this.txtDeliToPK == 0 && scan_type == '3') {
          this.showNotification( "warning", this.$t("please_input_deli_to_name"), "", 4000 );
        } else {
          this.clearGridDetail()
          this.processBC01()
        }
      },

      clearGridDetail(){
        this.$refs.grdDetail01.Clear()
        this.$refs.grdDetail02.Clear()
        this.$refs.grdDetail03.Clear()
        this.lengthGrd01=1
      },
  
      onAfterLoadMapping01() {},
  
      onCellClickGrdSearch(_event) {
        if (_event.data) {
          let oldLine = this.selectedLine;
          let oldfrom_date = this.from_date;
          if (_event.data.CASTING_YN == 1) {
            this.from_date = _event.data.FROM_TIME;
            this.to_date = _event.data.TO_TIME;
            this.selectedLine = Number(_event.data.LINE_ID);
          }
          if (oldLine != this.selectedLine || oldfrom_date != this.from_date) {
            this.loadCasting();
          }
        }
      },
  
      onAfterLoad1() {
        let chk1 = this.$refs.grdDetail01.getDataSource();
        if (chk1.length > 0) this.lengthGrd01 = 1
      },
      onAfterLoad2() {
        let chk2 = this.$refs.grdDetail02.getDataSource();
        if (chk2.length > 0) this.lengthGrd01 = 2
      },
      onAfterLoad3() {
        let chk3 = this.$refs.grdDetail03.getDataSource();
        if (chk3.length > 0) this.lengthGrd01 = 3
      },
  
      async loadCasting() {
        let result = await this._callProcedure("mes_sel_meca010_casting_toyo", [this.from_date, this.to_date, this.selectedLine], "Y");
        if (result) {
          this.$refs.grdCasting.setDataSource(result);
        }
      },
  
      onNew() {
        this.$refs.grdDetail01.Clear();
        this.$refs.grdDetail02.Clear();
        this.$refs.grdMapping01.Clear();
      },
  
      callBackEmployee(data) {
        this.empPK = data.PK;
        this.empName = data.FULL_NAME;
      },
  
      callBackPartner(data) {
        this.txtDeliToName = data.PARTNER_ID + " - " + data.PARTNER_NAME;
        this.txtDeliToPK = data.PK;
        this.$refs.txtParam2.focus();
      },
  
      async getWorkProcess() {
        let workProcessData = await this._callProcedure("GSF20_LG_SEL_WORK_PROCESS_01");
        this.process_list = workProcessData
        //  this.selected_process.unshift({ PK:'', TEXT:this.$t("select_all") });
        this.selected_process = workProcessData[0].PK
        this.getLine(workProcessData[0].PK)
      },
  
      async getLine(process_pk) {
        let lineData = await this._callProcedure("GSF20_LG_SEL_LINE_BY_WP", [process_pk]);
  
        this.set_line_list = [...lineData];
        this.selected_set_line = this.set_line_list[0].PK;
        this.line_list = [...lineData];
        this.line_list.unshift({ PK: '', TEXT: this.$t("select_all") });
        this.selected_line = this.line_list[0].PK;
  
      },
      async getShift() {
        let shiftData = await this._callProcedure("GSF20_LG_SYS_SEL_WORKSHIFT");
        this.set_shift_list = [...shiftData];
        this.shift_list = shiftData;
        this.shift_list.unshift({ CODE: '', TEXT: this.$t("select_all") });
        this.selected_shift = shiftData[0].CODE;
      },
  
      async onCellClickMaster({
        column,
        data,
        rowIndex,
        rowType
      }) {
        this.txtBuyerBoxBarcode = data.BUYER_ITEM_BC;
        this.onScanPallet("1");
      },
  
      deliToName() {
        this.$refs.delitoDialog.dialogIsShow = true;
      },
  
      clearDeliToName() {
        this.txtDeliToName = "";
        this.txtDeliToPK = 0;
      },
    },
  };
  </script>
  