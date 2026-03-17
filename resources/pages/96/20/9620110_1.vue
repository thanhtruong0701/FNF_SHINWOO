<template>
  <v-dialog id="bank-dialog" max-width="1910" v-model="dialogIsShow" transition="dialog-top-transition" class="custom01">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-1">
        <span>{{ $t("inspection_entry") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="onClose01()">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense class="pa-2">
            <v-spacer></v-spacer>
            <div class="d-flex">
              <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick01('SAVE')" :disabled="isProcessing||mstData.STATUS == 3||objSend.POP" />
              <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClick01('CONFIRM')" :disabled="isProcessing||mstData.STATUS == 3||objSend.POP" />
              <BaseButton icon_type="cancel" :btn_text="$t('unconfirm')" @onclick="onClick01('UNCONFIRM')" :disabled="isProcessing||objSend.POP" />
            </div>
          </v-row>
          <v-row dense>
            <v-col cols="3">
              <BaseInput :label="$t('insp_no')" v-model="mstData.INSPECT_NO" />
            </v-col>
            <v-col cols="2">
              <BaseDatePicker :label="$t('insp_dt')" v-model="mstData.INSPECT_DT" readonly />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('insp_time')" v-model="mstData.INSPECT_TIME" readonly />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('status')" v-model="mstData.STATUS_NM" />
            </v-col>
            <v-col cols="2">
              <BaseSelect :label="$t('final_result')" v-model="mstData.FINAL_RESULT" :lstData="cboFinalResult" item-text="NAME" item-value="CODE" disableSearch />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="2">
              <BaseDatePicker :label="$t('req_insp_dt')" v-model="mstData.REQ_DATE" />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('req_insp_no')" v-model="mstData.REQ_NO" />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('req_dept')" v-model="mstData.REQ_DEPT" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="2">
              <BaseDatePicker :label="$t('prod_wi_dt')" v-model="mstData.WORK_DT" readonly />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('prod_wi_no')" v-model="mstData.WI_NO" readonly />
            </v-col>
            <v-col cols="3">
              <BaseSelect :label="$t('line')" v-model="mstData.TLG_PB_LINE_PK" :lstData="cboWH" item-text="NAME" item-value="CODE" />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('requester')" v-model="mstData.INSPECTOR_NM" readonly />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="3">
              <BaseInput :label="$t('lot_no')" v-model="mstData.LOT_NO" />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('req_qty')" v-model="mstData.INS_QTY" />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('uom')" v-model="mstData.UOM" readonly />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('pass_qty')" v-model="mstData.PASS_QTY" />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('fail_qty')" v-model="mstData.FAILD_QTY" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="6">
              <BaseInput :label="$t('item')" v-model="mstData.ITEM" readonly />
            </v-col>
            <v-col cols="6">
              <BaseInput :label="$t('remark')" v-model="mstData.REMARK" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6" class="pr-1">
                <v-img ref="img1" :src="image1" max-width="700" max-height="300" aspect-ratio="1" class="blue lighten-5 cursor-point" @click="zoomImage1(1)" contain></v-img>
            </v-col>
            <v-col md="6" class="pl-1">
                <v-img ref="img2" :src="image2" max-width="700" max-height="300" aspect-ratio="1" class="blue lighten-5 cursor-point" @click="zoomImage1(2)" contain></v-img>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <!-- <div class="d-flex">
                <BaseButton icon_type="attach" :btn_text="$t('attach_files')" @onclick="onClick01('btnAttach')" />
              </div> -->
            </v-col>
            <v-col offset-md="7" md="1">
                <!-- dùng def Vue để nhập dữ liệu từ máy -->
                <!-- <v-text-field class="txtfld1" :label="$t('ins_result')" v-model="txtResult1" @keypress="setValue1" /> -->
            </v-col>
            <v-col offset-md="1" md="1">
              <div class="d-flex">
                <BaseButton icon_type="excel" :btn_text="$t('export')" @onclick="onClick01('excel1')" />
              </div>
            </v-col>
          </v-row>
          <!-- lưới xuất report -->
          <!-- <v-row dense v-show="showReport1"> -->
            <v-row dense>
            <v-col cols="12" class="pt-2">
              <DataGridView column-resizing-mode="widget" ref="grdDetai2" :header="grdDInitHeade2" select_mode="Single" :auto_load="false" :max_height="grdInitHeight-250" :sel_procedure="grdDProcSe2" :filter_paras="grdDSelParas" @onCellPrepared="onCellPrepare2" />
            </v-col>
          </v-row>
          <v-row dense class="pb-0 mb-0">
            <v-col offset-md="2" md="2">
							<v-row dense>
								<v-col offset-md="3" md="4">
									<!-- dùng def Vue để nhập dữ liệu từ máy -->
									<v-text-field class="txtfld1" :label="$t('ins_result')" v-model="txtResult1" @keypress="setValue1" />
								</v-col>
							</v-row>
            </v-col>
            <!-- <v-col offset-md="1" md="1">
              <div class="d-flex">
                <BaseButton icon_type="excel" :btn_text="$t('export')" @onclick="onClick01('excel1')" />
              </div>
            </v-col> -->
          </v-row>
          <v-row dense class="pt-0 mt-0">
            <v-col cols="12">
              <DataGridView column-resizing-mode="widget" ref="grdDetail" :header="grdDInitHeader" select_mode="Single" :auto_load="false" :max_height="grdInitHeight-250" :sel_procedure="grdDProcSel" :filter_paras="grdDSelParas"  @row-updated="rowUpdated" @cellClick="onClick02" @onCellPrepared="onCellPrepared" @onKeyDown="onKeyDown" />
            </v-col>
          </v-row>
          <view-file ref="refViewFile" :imageSend="imageSend"/>
          <files-upload-dialog ref="refFilesUploadDialog" @callBackData="getImageChoose" @refreshGrid="refreshGrid"/>
          <confirm-dialog ref="confirmDialog" @onConfirm="onConfirmYes"></confirm-dialog>
      </v-container>
    </v-card>
  </v-dialog>
  </template>
  
  <script>
  import moment from "moment";
  import FilesUploadDialog from  '@/pages/96/20/9620110_2';
  import ViewFile from  '@/pages/96/20/9620110_3';

  export default {
    layout: "default",
    middleware: "user",
    props: {
      callBackData: {
        type: Array,
        default: () => {
          return []
        },
      },
      objSend: {
        type:Object,
        default: ()=>{
          return {}
        }
      }
    },
  
    components: {
      FilesUploadDialog,
      ViewFile
    },
  
    data: () => ({
      lsCav01:[],
      showReport1:false,
      grdDInitHeade2:[],
      arr01: [],
      idx01: 0,
      txtResult1:"",
      imageSend: null,
      chk01:true,
      image1: require('@/assets/images/no_image.png'),
      image2: require('@/assets/images/no_image.png'),
      mstData:{
        _rowstatus: '',
        PK: 0,
        TLG_WI_PLAN_PK:null,
        TIME_COL:null,
        INSPECT_NO: "",
        INSPECT_TIME: "",
        INSPECT_DT: "",
        TLG_INSPECT_REQ_M_PK: "",
        ITEM_PK: "",
        CUSTOMER_PK: "",
        INSPECTOR_PK: null,
        STATUS: "",
        CRT_BY: "",
        REQ_DEPT:"",
        LOT_NO:"",
        CRT_DT: "",
        MOD_BY: "",
        STATUS_NM:"",
        MOD_DT: "",
        REMARK: "",
        INCOME_DT: "",
        LOT_QTY: "",
        LOTNO_SUPPLIER: "",
        INCOME_NO: "",
        REQ_NO: "",
        REQ_DATE: "",
        CHECKED_PK: "",
        APPROVE_PK: "",
        CUSTOMER_NM: "",
        ITEM: "",
        PASS_QTY: "0",
        FAILD_QTY: "0",
        INSPECTOR_NM: "",
        UOM: "",
        TLG_PB_LINE_PK: "",
        WI_NO: "",
        WORK_DT: "",
        FORM_TYPE: "",
        FINAL_RESULT: '',
        ITEM_PIC: null,
        STATUS: 1
      },
      cboWH: [],
      currentDate: moment(new Date()).format("YYYYMMDD"),
      headerGrdD: [],
      dialogIsShow: false,
      itemCell: {},
    }),
  
    async created() {
      // this.initMstData();
      this.initMstPara();
      const dso1 = {
        type: "list",
        selpro: "SYS_SEL_LIST_WHTYPE_2",
        para: [this.user.PK],
      };
      const result1 = await await this._dsoCall(dso1, "select", false);
      if (result1) {
        this.cboWH = result1;
        this.cboWH.unshift({
          CODE: "",
          NAME: ""
        });
      }
    },
   
    watch: {
      dialogIsShow(val) {
        if (val) {
          this.mstData.TLG_WI_PLAN_PK = this.objSend.TLG_WI_PLAN_PK
          this.mstData.TIME_COL = this.objSend.COL_CD
          this.image1 = null
          this.image2 = null
          this.onClick01('MASTER')
        }
      },
    },
  
    mounted() {
    },
  
    computed: {
      cboFinalResult() {
        let _cboFinalResult = [
          { NAME: this.$t('waiting'), CODE: 1 }, 
          { NAME: this.$t('pass'), CODE: 2 }, 
          { NAME: this.$t('failed'), CODE: 3 },
          { NAME: this.$t('skip'), CODE: 4 }, 
        ];
        return _cboFinalResult;
      },
      user() {
        return this.$store.getters["auth/user"];
      },
      grdInitHeight() {
        return this._calculateHeight(this.formContainerHeight, 75)
      },
      grdDInitHeader() {
        const _grdDInitHeader = [
          { dataField: "SEQ3", caption: this.$t("seq3"), width: 60, allowEditing: false, visible: false, },
          { dataField: "SEQ", caption: this.$t("seq"), width: 60, allowEditing: false, visible: true, },
          { dataField: "TLG_INSP_ENTRY_D_PK", caption: this.$t("tlg_insp_entry_d_pk"), width: 0, allowEditing: false, visible: false, },
          { dataField: "TLG_INSP_ENTRY_M_PK", caption: this.$t("tlg_insp_entry_m_pk"), width: 0, allowEditing: false, visible: false, },
          { dataField: "INS_MASTER_ASSET_PK", caption: this.$t("ins_master_asset_pk"), width: 0, allowEditing: false, visible: false, },
          { dataField: "TLG_MA_MOLD_CAVITY_PK", caption: this.$t("tlg_ma_mold_cavity_pk"), width: 0, allowEditing: false, visible: false, },
          { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 0, allowEditing: false, visible: false, },
          { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 0, allowEditing: false, visible: false, },
          { dataField: "INS_TYPE_PK", caption: this.$t("ins_type"), width: 0, allowEditing: false, visible: false,  },
          { dataField: "INS_POINT_PK", caption: this.$t("ins_point"), width: 0, allowEditing: false, visible: false, },
          { dataField: "INS_OBJ_PK", caption: this.$t("ins_object"), width: 0, allowEditing: false, visible: false, },
          { dataField: "SPEC_METHOD_PK", caption: this.$t("spec_method"), width: "auto", allowEditing: false, visible: false, },
          { dataField: "SPEC_UNIT_PK", caption: this.$t("spec_unit"), width: "auto", allowEditing: false, visible: false, },
          { dataField: "SPEC_CONTENTS_PK", caption: this.$t("spec_contents"), width: "auto", allowEditing: false, visible: false,  },
          { dataField: "SPEC_STANDARD_PK", caption: this.$t("spec_standard"), width: 120, allowEditing: false, visible: false,  },
          { dataField: "CYCLE_CODE", caption: this.$t("cycle"), width: 120, allowEditing: false, visible: false,  },
          { dataField: "INS_METHOD_PK", caption: this.$t("input_type"), width: 120, allowEditing: false, visible: false, },
          { dataField: "MAX", caption: this.$t("usl"), width: 60, allowEditing: false, visible: true, alignment: "right" },
          { dataField: "UCL", caption: this.$t("ucl"), width: 60, allowEditing: false, visible: true, alignment: "right" },
          { dataField: "LCL", caption: this.$t("lcl"), width: 60, allowEditing: false, visible: true, alignment: "right" },
          { dataField: "MIN", caption: this.$t("lsl"), width: 60, allowEditing: false, visible: true, alignment: "right" },
          { dataField: "CAV", caption: this.$t("cav"), width: 80, allowEditing: false, visible: true, },
          { dataField: "INSPECT_RESULT", caption: this.$t("inspect_result"), width: 120, allowEditing: true, visible: true, alignment: "right" },
          { dataField: "RESULT", caption: this.$t("result"), width: 80, allowEditing: true, visible: true, alignment: "right" },
          { dataField: "ITEM_PIC", caption: this.$t("item_pic_result"), width: 0, allowEditing: false, visible: true, },
          { dataField: "ITEM_PIC_MST_ASSET", caption: this.$t("item_pic_mst_asset"), width: 0, allowEditing: false, visible: false, },
          { dataField: "ITEM_PIC_RESULT", caption: this.$t("item_pic_result"), width: 0, allowEditing: false, visible: false,},
          // { dataField: "APPLY_DATE_FR", caption: this.$t("apply_date_fr"), width: 120, allowEditing: false, visible: true, dataType: "date", },
          // { dataField: "APPLY_DATE_TO", caption: this.$t("apply_date_to"), width: 120, allowEditing: false, visible: true, dataType: "date", },
          // { dataField: "ATTACH_FILE", caption: this.$t("attach_file"), width: 120, allowEditing: false, visible: true, },
          // { dataField: "GRAPH", caption: this.$t("graph"), width: 120, allowEditing: false, visible: true, dataType: "checkbox",},
        ];
        return _grdDInitHeader;
      },
      grdDProcSe2() {
        return 'LG_SEL_9620110_1_6_NOCACHE';
      },
      grdDProcSel() {
        return 'LG_SEL_9620110_1_3_NOCACHE';
      },
      grdDSelParas() {
        const _grdDSelParas = [this.mstData.PK];
        return _grdDSelParas;
      },
      grdDProcUpd() {
        let _grdDProcUpd = "LG_UPD_9620110_1_3";
        return _grdDProcUpd;
      },
      grdDUpdParas() {
        let _grdDUpdParas = ['PK', 'TLG_INSPECTION_ENTRY_M_PK', 'INS_TYPE_PK', 'MIN_VALUE', 'MAX_VALUE', 'TLG_PROPERTY_SPEC_PK_METHOD', 'TLG_PROPERTY_SPEC_PK_UOM', 'TLG_PROPERTY_SPEC_PK_CONTENT', 'SEQ', 'DATA_TYPE', 'REMARK', 'INSPECT_RESULT', 'INSPECT_TIME', 'SPECIAL_PASS', 'PASS_YN', 'INS_MASTER_PK'];
        return _grdDUpdParas;
      },
    },
  
    methods: {
      setValue1(e){
        if(e.keyCode == 13){
          if(this.idx01 == 0) {
            this.showNotification("warning",this.$t("please_choose_one_row"),"",3000)
            this.txtResult1 = ""
            return
          }
          if(this.idx01 == this.arr01.length+1) this.idx01 -= 1
          this.$refs.grdDetail.selectRowsByIndexes(this.idx01-1)
          let cellSel = this.$refs.grdDetail.getSelectRowsData()
          this.$refs.grdDetail.setCellValue("INSPECT_RESULT",this.txtResult1,cellSel[0].TLG_INSP_ENTRY_D_PK,"TLG_INSP_ENTRY_D_PK")
          // this.$refs.grdDetail.setCellValue("INSPECT_RESULT",this.txtResult1,cellSel[0].SEQ3,"SEQ3")
          this.idx01 += 1
          this.txtResult1 = ""
        }
      },
      onKeyDown(e) {
        // if (e.keyCode == 13) {
        //   setTimeout(() => {
        //     let focusCell = this.$refs.grdDetail.getFocusCell();
        //     this.$refs.grdDetail.selectCellByIndex(focusCell.newRowIndex + 1, focusCell.newColumnIndex);
        //   }, 100);
        // }
      },
      refreshGrid(){
        this.loadDataGrdD()
      },
      async onClick02(cell){
        const dso = {
          type: "list",
          selpro: "LG_SEL_9620110_1_8_NOCACHE",
          para: [cell.data.TLG_INSP_ENTRY_D_PK]
        };
        const result = await this._dsoCall(dso, "select", false);
        let img01 = null
        let img02 = null
        if(result.length > 0) {
          img01 = result[0].ITEM_PIC_RESULT
          img02 = result[0].ITEM_PIC_MST_ASSET
        }
        let arrayBuffer1 = null;
        arrayBuffer1 = img01;
        let arrayBuffer2 = null;
        arrayBuffer2 = img02;
        if (arrayBuffer2 != null) {
          let base64String2 = this._arrayBufferToBase64(arrayBuffer2.data);
          this.image2 = "data:image/png;base64, " + base64String2;
        } else {
          this.image2 = null
        }
        if (arrayBuffer1 != null) {
          let base64String1 = this._arrayBufferToBase64(arrayBuffer1.data);
          this.image1 = "data:image/png;base64, " + base64String1;
        } else {
          this.image1 = null
        }
        for (let i = 0; i < this.arr01.length; i++) {
          if(this.arr01[i].TLG_INSP_ENTRY_D_PK == cell.data.TLG_INSP_ENTRY_D_PK) this.idx01 = i+1
        }
      },
      getImageChoose(data) {
        let arrayBuffer = null;
        arrayBuffer = data;
        let base64String = this._arrayBufferToBase64(arrayBuffer.data);
        this.image1 = "data:image/png;base64, " + base64String;
      },
      zoomImage1(val){
        switch (val) {
          case 1:
          this.imageSend = this.image1
            break;
          case 2:
          this.imageSend = this.image2
            break;
        
          default:
            break;
        }
        this.$refs.refViewFile.dialogIsShow = true
      },
      onClose01(){
        this.dialogIsShow = false
        this.idx01=0
        this.$emit("callBackData", 0);
      },
      onCellPrepare2(ee1) {
        let chk04 = this.lsCav01.filter(item => item.CAV == ee1.column.dataField)
        if(chk04.length > 0) {
          if(ee1.data != undefined) {
            if (ee1.data[chk04[0].CAV] < ee1.data.UCL && ee1.data[chk04[0].CAV] > ee1.data.LCL) {
              ee1.cellElement.style.color = "#000000"
            }
            if ((ee1.data[chk04[0].CAV] >= ee1.data.UCL && ee1.data[chk04[0].CAV] <= ee1.data.MAX) || (ee1.data[chk04[0].CAV] <= ee1.data.LCL && ee1.data[chk04[0].CAV] >= ee1.data.MIN)) {
              ee1.cellElement.style.color = "#FFA500"
            }
            if (ee1.data[chk04[0].CAV] > ee1.data.MAX || ee1.data[chk04[0].CAV] < ee1.data.MIN) {
              ee1.cellElement.style.color = "#FF0000"
            }
            if (ee1.data[chk04[0].CAV] == "NG") {
              ee1.cellElement.style.color = "#FF0000"
            }
            if (ee1.data[chk04[0].CAV] == "OK") {
              ee1.cellElement.style.color = "#009900"
            }
          }
          
        }
      },
      onCellPrepared(ee1) {
        if (ee1.rowType == "data" && ee1.column.dataField=="INSPECT_RESULT") {
          if (ee1.data.INSPECT_RESULT < ee1.data.UCL && ee1.data.INSPECT_RESULT > ee1.data.LCL) {
            ee1.cellElement.style.color = "#000000"
          }
          if ((ee1.data.INSPECT_RESULT >= ee1.data.UCL && ee1.data.INSPECT_RESULT <= ee1.data.MAX) || (ee1.data.INSPECT_RESULT <= ee1.data.LCL && ee1.data.INSPECT_RESULT >= ee1.data.MIN)) {
            ee1.cellElement.style.color = "#FFA500"
          }
          if (ee1.data.INSPECT_RESULT > ee1.data.MAX || ee1.data.INSPECT_RESULT < ee1.data.MIN) {
            ee1.cellElement.style.color = "#FF0000"
          }
        }

        // + Màu đen: LSL < LCL <value < UCL < USL 
        // + Màu cam: UCL < value or value < LCL 
        // + Màu đỏ: Value < LSL or value >USL 
        // row.data.INSPECT_RESULT
        // if (row.data.INSPECT_RESULT < row.data.UCL && row.data.INSPECT_RESULT > row.data.LCL) {
        //   // e.cellElement.style.color = "#000000"
        // }
        // if ((row.data.INSPECT_RESULT >= row.data.UCL && row.data.INSPECT_RESULT <= row.data.MAX) || (row.data.INSPECT_RESULT <= row.data.LCL && row.data.INSPECT_RESULT >= row.data.MIN)) {
        //   // e.cellElement.style.color = "#FFA500"
        // }
        // if (row.data.INSPECT_RESULT > row.data.MAX || row.data.INSPECT_RESULT < row.data.MIN) {
        //   // e.cellElement.style.color = "#FF0000"
        // }
      },
      rowUpdated(row, colName) {
        switch (colName) {
          case "INSPECT_RESULT":
            if (parseFloat(row.data.INSPECT_RESULT) <= parseFloat(row.data.MAX) && parseFloat(row.data.INSPECT_RESULT) >= parseFloat(row.data.MIN)) {
              row.data.RESULT = "OK"
            } else {
              row.data.RESULT = "NG"
            }
            break;
        
          default:
            break;
        }
      },
      onRowPrepared(e) {
        // if (e.rowType == "data") {
        //   if (e.data.PASS_YN == "N") {
        //     e.rowElement.style.backgroundColor = "#ff7700";
        //   }
        // }
      },
      onGrdDetailCellClick(row) {
        this.rowData = {
          PK: 0
        };
        if (row.data.PK && row.data.PK != undefined) {
          this.rowData = row.data;
        }
      },
      onClickCell(cell) {
        this.itemCell = cell.data;
      },
      async saveDataGrdDetail() {
        let data1 = this.$refs.grdDetail.getDataSource()
        data1.forEach(ee1 => {
          if (parseFloat(ee1.INSPECT_RESULT) < parseFloat(ee1.MAX) && parseFloat(ee1.INSPECT_RESULT) > parseFloat(ee1.MIN)) {
              ee1.RESULT = "OK"
            } else {
              ee1.RESULT = "NG"
            }
        });
        this.$refs.grdDetail.setDataSource(data1)
        const dsoGrdD = {
          type: "grid",
          updpro: "LG_UPD_9620110_1_3",
          // TLG_INSP_ENTRY_D_PK, TLG_INSP_ENTRY_M_PK, INS_MASTER_ASSET_PK, CAV, INSPECT_RESULT
          elname: ["_rowstatus", "TLG_INSP_ENTRY_D_PK", "TLG_INSP_ENTRY_M_PK", "INS_MASTER_ASSET_PK", "TLG_MA_MOLD_CAVITY_PK", "INSPECT_RESULT", "RESULT" ],
          data: data1,
        };
        const res = await this._dsoCall(dsoGrdD, "update", true);
        if (res != null && res != undefined) {
          this.loadDataGrdD()
        }
      },
      onDblClickCell(row) {
        let _data = [row.data];
        this.$emit("callBackData", _data);
        this.dialogIsShow = false;
      },
      async loadDataGrid2(){
        let merge1 = []
        let header1 = [
          // { dataField: "SEQ3", caption: this.$t("seq3"), width: 60, allowEditing: false, visible: false, },
          { dataField: "SEQ", caption: this.$t("seq"), width: 60, allowEditing: false, visible: true, },
          // { dataField: "TLG_INSP_ENTRY_D_PK", caption: this.$t("tlg_insp_entry_d_pk"), width: 0, allowEditing: false, visible: false, },
          // { dataField: "TLG_INSP_ENTRY_M_PK", caption: this.$t("tlg_insp_entry_m_pk"), width: 0, allowEditing: false, visible: false, },
          // { dataField: "INS_MASTER_ASSET_PK", caption: this.$t("ins_master_asset_pk"), width: 0, allowEditing: false, visible: false, },
          // { dataField: "TLG_MA_MOLD_CAVITY_PK", caption: this.$t("tlg_ma_mold_cavity_pk"), width: 0, allowEditing: false, visible: false, },
          { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 0, allowEditing: false, visible: false, },
          { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 0, allowEditing: false, visible: false, },
          // { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 0, allowEditing: false, visible: false, },
          { dataField: "INS_TYPE_PK", caption: this.$t("ins_type"), width: 0, allowEditing: false, visible: false,  },
          { dataField: "INS_POINT_PK", caption: this.$t("ins_point"), width: 0, allowEditing: false, visible: false, },
          { dataField: "INS_OBJ_PK", caption: this.$t("ins_object"), width: 0, allowEditing: false, visible: false, },
          // { dataField: "SPEC_METHOD_PK", caption: this.$t("spec_method"), width: "auto", allowEditing: false, visible: true, },
          // { dataField: "SPEC_UNIT_PK", caption: this.$t("spec_unit"), width: "auto", allowEditing: false, visible: true, },
          // { dataField: "SPEC_CONTENTS_PK", caption: this.$t("spec_contents"), width: "auto", allowEditing: false, visible: true,  },
          // { dataField: "SPEC_STANDARD_PK", caption: this.$t("spec_standard"), width: 120, allowEditing: false, visible: true,  },
          // { dataField: "CYCLE_CODE", caption: this.$t("cycle"), width: 120, allowEditing: false, visible: true,  },
          // { dataField: "INS_METHOD_PK", caption: this.$t("input_type"), width: 120, allowEditing: false, visible: true, },
          { dataField: "MAX", caption: this.$t("usl"), width: 60, allowEditing: false, visible: true, alignment: "right", formatFloat:3 },
          { dataField: "UCL", caption: this.$t("ucl"), width: 60, allowEditing: false, visible: true, alignment: "right", formatFloat:3 },
          { dataField: "LCL", caption: this.$t("lcl"), width: 60, allowEditing: false, visible: true, alignment: "right", formatFloat:3 },
          { dataField: "MIN", caption: this.$t("lsl"), width: 60, allowEditing: false, visible: true, alignment: "right", formatFloat:3 },
        ]
        header1.forEach(ee1 => {
          merge1.push(ee1)
        });
        let header2 = []
        const dso1 = {
          type: "list",
          selpro: "LG_SEL_9620110_1_1",
          para: [this.mstData.PK]
        };
        let res1 = await this._dsoCall(dso1, "select", false);
        if(res1.length > 0){
          this.lsCav01 = res1
          res1.forEach(ee1 => {
            let obj1 = { dataField: ee1.CAV, caption: this.$t(ee1.CAV), width: 80, allowEditing: false, visible: true }
            // let obj1 = { dataField: ee1.CAV, caption: this.$t(ee1.CAV), width: 80, allowEditing: false, visible: true, formatFloat:3 }
            header2.push(obj1)
          });
          header2.forEach(ee1 => {
            merge1.push(ee1)
          });
        }
        let header3 = [
        	{ dataField: "SPEC_UNIT_PK", caption: this.$t("spec_unit"), width: "auto", allowEditing: false, visible: true, },  
					// { dataField: "INSPECT_RESULT", caption: this.$t("inspect_result"), width: 80, allowEditing: true, visible: true, alignment: "right" },
          // { dataField: "RESULT", caption: this.$t("result"), width: 80, allowEditing: true, visible: true, alignment: "right" },
          // { dataField: "ITEM_PIC", caption: this.$t("item_pic_result"), width: 0, allowEditing: false, visible: true, },
          // { dataField: "ITEM_PIC_MST_ASSET", caption: this.$t("item_pic_mst_asset"), width: 0, allowEditing: false, visible: false, },
          // { dataField: "ITEM_PIC_RESULT", caption: this.$t("item_pic_result"), width: 0, allowEditing: false, visible: false,},
        ]
        header3.forEach(ee1 => {
          merge1.push(ee1)
        });
        this.grdDInitHeade2 = merge1
        const dsoGrdD = {
          type: "list",
          selpro: "LG_SEL_9620110_1_6_v2_NOCACHE",
          para: [this.mstData.PK]
        };
        let resGrdD = await this._dsoCall(dsoGrdD, "select", false);
        if (resGrdD != null && resGrdD != undefined && resGrdD.length > 0) {
          resGrdD.forEach(ee1 => {
            ee1._rowstatus = ''
            ee1.MIN = ee1.MIN == null ? "" : Math.round(ee1.MIN * 100000) / 100000
            ee1.UCL = ee1.UCL == null ? "" : Math.round(ee1.UCL * 100000) / 100000
            ee1.LCL = ee1.LCL == null ? "" : Math.round(ee1.LCL * 100000) / 100000
            ee1.MAX = ee1.MAX == null ? "" : Math.round(ee1.MAX * 100000) / 100000
            ee1.INSPECT_RESULT = ee1.INSPECT_RESULT == null ? "" : Math.round(ee1.INSPECT_RESULT * 100000) / 100000
            res1.forEach(ee2 => {
              ee1[ee2.CAV] = ee1[ee2.CAV] == null ? "" : Math.round(ee1[ee2.CAV] * 100000) / 100000
            });
          });
          const dsoChkResult = {
            type: "list",
            selpro: "LG_SEL_9620110_1_7_NOCACHE",
            // para: [284]
            para: [this.mstData.PK]
          };
          let resChkResult = await this._dsoCall(dsoChkResult, "select", false);
          let obj = { SEQ: "", ITEM_CODE: "", SPEC_METHOD_PK: "", SPEC_UNIT_PK: "", SPEC_CONTENTS_PK: "", SPEC_STANDARD_PK: "", CYCLE_CODE: "", INS_METHOD_PK: "", MIN: "", UCL: "", LCL: "", MAX: "", ITEM_NAME: "", }
          this.lsCav01.forEach(ee1 => {
            obj[ee1.CAV] = "OK"
          });
          if (resChkResult.length > 0) {
            resChkResult.forEach(ee2 => { if(ee2.RESULT == 'NG'){ obj[ee2.CAV] = 'NG' } });
          }
          resGrdD.push(obj)
          this.$refs.grdDetai2.setDataSource([]);
          this.$refs.grdDetai2.setDataSource(resGrdD);
        }
      },
      async loadDataGrdD() {
        let proce1 = "LG_SEL_9620110_1_3_NOCACHE"
        const dsoChk1 = {
          type: "list",
          selpro: "LG_SEL_9620110_1_5_NOCACHE",
          para: [this.mstData.PK]
        };
        let resChk1 = await this._dsoCall(dsoChk1, "select", false);
        if(resChk1[0].TLG_INSP_ENTRY_D_PK == null) proce1 = "LG_SEL_9620110_1_4_NOCACHE"
        const dsoGrdD = {
          type: "list",
          selpro: proce1,
          para: [this.mstData.PK]
        };
        let resGrdD = await this._dsoCall(dsoGrdD, "select", false);
        if (resGrdD != null && resGrdD != undefined && resGrdD.length > 0) {
          let chk02 = false
          if(resGrdD[0].TLG_INSP_ENTRY_D_PK == null) chk02 = true
          resGrdD.forEach(ee1 => {
            if(ee1.TLG_INSP_ENTRY_D_PK == null) ee1._rowstatus = 'i'
            ee1.MIN = ee1.MIN == null ? "" : Math.round(ee1.MIN * 100000) / 100000
            ee1.UCL = ee1.UCL == null ? "" : Math.round(ee1.UCL * 100000) / 100000
            ee1.LCL = ee1.LCL == null ? "" : Math.round(ee1.LCL * 100000) / 100000
            ee1.MAX = ee1.MAX == null ? "" : Math.round(ee1.MAX * 100000) / 100000
            ee1.INSPECT_RESULT = ee1.INSPECT_RESULT == null ? "" : Math.round(ee1.INSPECT_RESULT * 100000) / 100000
          });
          this.$refs.grdDetail.setDataSource([]);
          this.$refs.grdDetail.setDataSource(resGrdD);
          this.arr01 = resGrdD
          this.loadDataGrid2()
          if (chk02) {
            this.saveDataGrdDetail()
          }
        }
      },
      attachFileDetail() {
        if (this.mstData.STATUS == 3) {
          this.showNotification("danger", this.$t("THIS INSPECTION IS CONFIRM !!! CAN NOT MODIFY !!!"), "", 3000)
          return
        }
        let chkData01 = this.$refs.grdDetail.getDataSource()
        let chk03 = false
        chkData01.forEach(ee1 => {
          if (ee1._rowstatus == 'u') {
            chk03 = true
          }
        });
        if (chk03) {
          this.showNotification("warning", this.$t("please_save_first"), "", 3000)
          return
        }
        let rowSel01 = this.$refs.grdDetail.getSelectRowsData();
        if (rowSel01.length == 1) {
          this.$refs.refFilesUploadDialog.dataGrid1 = [];
          this.$refs.refFilesUploadDialog.P_MASTER_PK = rowSel01[0].TLG_INSP_ENTRY_D_PK;
          this.$refs.refFilesUploadDialog.isApprove = false;
          this.$refs.refFilesUploadDialog.dialogIsShow = true;
        } else {
          this.showNotification("warning", this.$t("please_choose_one_row"), "", 3000)
        }
      },
      onConfirmYes(){
        this.mstData._rowstatus = 'u'
        this.mstData.STATUS = 3
        this.onSaveMaster01()
      },
      async onReport01(){
        setTimeout(() => {
          this.$refs.grdDetai2.exportToExcelDefault()
          this.$refs.grdDetai2.exportToExcel()
          this.showReport1 = false
        }, 500);
      },
      async onClick01(action) {
        switch (action) {
          case 'excel1':
            this.onReport01()
            break
          case 'UNCONFIRM':
            this.mstData._rowstatus = 'u'
            this.mstData.STATUS = ''
            this.onSaveMaster01()
            break
          case 'CONFIRM':
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_confirm"))
            break
          case 'btnAttach':
            this.attachFileDetail();
            break
          case 'MASTER':
            if (this.mstData.TLG_WI_PLAN_PK == null && this.mstData.TIME_COL == null) {
              break;
            }
            const _dsoMaster = {
              type: "control",
              selpro: "LG_SEL_9620110_1_1_NOCACHE",
              para: [this.objSend.TLG_WI_PLAN_PK, this.objSend.COL_CD],
            };
            let _rtnMaster = await this._dsoCall(_dsoMaster, "select", false);
            if (_rtnMaster) {
              this.mstData = {
                ..._rtnMaster
              };
              if(!this.objSend.POP){
                this.mstData.INSPECT_TIME = this.objSend.COL_NM
                this.mstData.INSPECT_DT = this.objSend.INSPECT_DT
                this.mstData.REQ_DATE = this.objSend.INSPECT_DT
                this.mstData.TIME_COL = this.objSend.COL_CD
                this.mstData.TLG_WI_PLAN_PK = this.objSend.TLG_WI_PLAN_PK
                this.mstData.ITEM = this.objSend.ITEM_NAME
              }
              if (this.mstData.INSPECTOR_NM == null) this.mstData.INSPECTOR_NM = '[' + this.user.USER_ID + '] ' + this.user.USER_NAME
              if (this.mstData.PK == undefined||this.mstData.PK == 0||this.mstData.PK == null) {
                this.onClick01("SAVE")
              } else {
                this.onClick01('grdDetail');
              }
            }
            break;
          case 'grdDetail':
            this.loadDataGrdD();
            break;
          case 'SAVE':
            this.mstData._rowstatus = 'u'
            this.onSaveMaster01()
            break;
        }
      },
      async onSaveMaster01(){
        let _dsoMasterSave = {
          type: "control",
          selpro: "LG_SEL_9620110_1_2_NOCACHE",
          updpro: "LG_UPD_9620110_1_1",
          para: [this.mstData.PK],
          elname: this.mstParamSave,
          data: this.mstData
        };
        let _rtnMasterSave = await this._dsoCall(_dsoMasterSave, "update", false);
        if (_rtnMasterSave) {
          this.mstData = {
            ..._rtnMasterSave
          };
          this.saveDataGrdDetail()
        }
      },
      initMstPara() {
        this.mstParamSave = ['_rowstatus', 'PK', 'TLG_WI_PLAN_PK', 'TIME_COL', 'INSPECT_NO', 'INSPECT_DT', 'INSPECT_TIME', 'STATUS_NM', 'FINAL_RESULT', 'REQ_DATE', 'REQ_NO', 'REQ_DEPT', 'TLG_PB_LINE_PK', 'INSPECTOR_NM', 'LOT_NO', 'INS_QTY', 'PASS_QTY', 'FAILD_QTY', 'REMARK','STATUS' ];
      },
      initMstData() {
        this.mstData = {
          _rowstatus: 'u',
          PK: "0",
          INSPECT_NO: "",
          INSPECT_TIME: this.objSend.COL_NM,
          INSPECT_DT: this._formatDateToSave(new Date()),
          TLG_INSPECT_REQ_M_PK: "",
          ITEM_PK: "",
          CUSTOMER_PK: "",
          INSPECTOR_PK: this.user.PK,
          LOTNO: "",
          STATUS: "",
          CRT_BY: "",
          CRT_DT: "",
          MOD_BY: "",
          MOD_DT: "",
          REMARK: "",
          INCOME_DT: "",
          LOT_QTY: "",
          LOTNO_SUPPLIER: "",
          INCOME_NO: "",
          REQ_NO: "",
          REQ_DATE: "",
          TLG_IN_WAREHOUSE_PK_INCOME: "",
          TLG_IN_WAREHOUSE_PK_TRANS: "",
          LINE_GROUP_PK: "",
          CHECKED_PK: "",
          APPROVE_PK: "",
          CUSTOMER_NM: "",
          ITEM: "",
          PASS_QTY: "0",
          FAILD_QTY: "0",
          INSPECTOR_NM: '[' + this.user.USER_ID + '] ' + this.user.USER_NAME,
          UOM: "",
          TLG_PB_LINE_PK: "",
          PROD_WI_NO: "",
          PROD_WI_DT: "",
          FORM_TYPE: this.formType,
          FINAL_RESULT: ''
        };
      },
    },
  };
  </script>
  
  <style scoped>
  .txtfld1 { padding: 0px; margin: 0px; }
  .cursor-point { cursor: pointer; }
	.custom01 { margin-top: -20px; }
  </style>
  