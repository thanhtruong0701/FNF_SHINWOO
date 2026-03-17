<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="4">
      <v-row dense class="px-2 py-1">
        <v-col md="12">
          <BaseSelect item-value="PK" item-text="TEXT" :label="$t('work_proc')" :lstData="process_list" v-model="selected_process"  readonly/>
        </v-col>
        <v-col md="12">
          <BaseSelect item-value="PK" item-text="TEXT" :label="$t('line')" :lstData="line_list" v-model="selected_line"/>
        </v-col>
        <v-col md="6">
          <BaseDatePicker null v-model="map_date_from" start :label="$t('work_date_from')"/>
        </v-col>
          <v-col md="6">
          <BaseDatePicker null v-model="map_date_to" default :label="$t('work_date_to')"/>
        </v-col>
        <v-col md="6">
          <BaseSelect item-value="CODE" item-text="TEXT" :label="$t('shift')" :lstData="shift_list" v-model="selected_shift"/>
        </v-col>
         <v-col md="6">
          <BaseInput :label="$t('item')" v-model="item_name"/>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('mold_id')" v-model="mold_id"/>
        </v-col>
        <v-col md="6">                
          <BaseSelect item-value="PK" item-text="TEXT" :label="$t('status')" :lstData="status_list" v-model="selected_status"/>
        </v-col>
        <v-col md="9">
          <BaseInput :label="$t('wi_no')" v-model="wi_no"/>
        </v-col>
        <v-col md="3" class="d-flex justify-end">
          <BaseButton icon_type="search" @onclick="$refs.grdMaster.loadData()"/>     
        </v-col>
        <v-col md="12">                
          <DataGridView
            ref="grdMaster"                   
            select_mode="Single"
            :auto_load="true"
            :max_height="heightGrdDetail03"
            @cellClick="onCellClickGrdSearch"
            
            sel_procedure="LG_SEL_MEPD080_01_1_NOCACHE"           
            :filter_paras="[
              this.selected_process,
              this.selected_line,
              this.map_date_from,
              this.map_date_to,
              this.selected_shift,
              this.item_name,
              this.mold_id,
              this.selected_status,
              this.wi_no,
            ]"
            :header="[
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false},                            
              {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, width: 120},  
              {dataField: 'WORK_DT',caption: this.$t('work_date'), allowEditing: false, dataType: 'date'},       
              {dataField: 'WORK_SHIFT',caption: this.$t('work_shift'), allowEditing: false},     
              {dataField: 'LINE_NAME',caption: this.$t('line_name'), allowEditing: false},              
              {dataField: 'GOOD_QTY',caption: this.$t('good_qty'), allowEditing: false, formatFloat: 0},
              {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false},
              {dataField: 'WI_NO',caption: this.$t('wi_no'), allowEditing: false},              
              {dataField: 'WP_NAME',caption: this.$t('work_process'), allowEditing: false, visible: false},
              {dataField: 'FROM_TIME',caption: this.$t('start_time'), allowEditing: false, visible: false},
              {dataField: 'TO_TIME',caption: this.$t('end_time'), allowEditing: false, visible: false},
               {dataField: 'HHMM_FROM',caption: this.$t('start_time'), allowEditing: false},
              {dataField: 'HHMM_TO',caption: this.$t('end_time'), allowEditing: false},
            ]"
          />
        </v-col>
      </v-row>
    </v-col>
    <v-col md="8">
      <v-row class="pt-1" dense>
       
      </v-row>
      
      <v-row align="center" no-gutters class="pt-2">
        <BaseGridView
          ref="grdCasting"
          :editable="true"
          :selectionmode="'singlerow'"
          :headertype="1"
          :height="grdHeight12"
          :showaggregates="false" :showstatusbar="false"
          :statusbarheight="120"
          :header="castingHeader"
          sel_procedure="mes_sel_mepd080_casting_toyo"
          :filter_paras="[from_date, to_date, from_shot, to_shot, selectedLine]"
        ></BaseGridView>
      </v-row>
    </v-col>
  </v-row>
  <CancelPalletConfirmDialog ref="refCancelPalletConfirm" :dialogInfo="[$t('do_you_want_cancel_pallet'),'warning']" @onConfirm="onCancelPallet()" />
  <DeleteMapConfirmDialog ref="refDeleteMapConfirm" :dialogInfo="[$t('do_you_want_delete_map'),'warning']" @onConfirm="onDeleteMap()" />
  <EmployeeDialog ref="refEmployeeDialog" @callBackData="callBackEmployee" :multiSelectMode="false" />
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelPalletConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    DeleteMapConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
  },

  props: {},

  data: () => ({

    grdHeight11: 100,
    grdHeight12: 100,
    rowHeight00: 28,
    grdHeight00: 30,

    process_list: [],
    line_list: [],
    shift_list: [],
    status_list: [],

    selected_process: null,
    selected_line: null,
    map_date_from: null,
    map_date_to: null,
    selected_shift: null,
    item_name: null,
    mold_id: null,
    selected_status: null,
    wi_no: null,

    txtBuyerBoxwi_noPK: null,
    txtBuyerwi_no: null,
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
    from_shot: '', 
    to_shot: '',  
    selectedLine: '',
    castingHeader: [],

    mapDate: '',

    txtRandPointID: 0, //1660386528576682,
    txtRandExecKey: 0,

    mapDateFrom: '', mapDateTo: '', customer_name: '', searchNo: '', worker_name: '', item_name: '', processing_box: '', buyer_box: ''
  }),
  async created() {
    this.createHeader();
    this.empPK = this.user.THR_ABEMP_PK;
    this.empName = this.user.THR_ABEMP_PK ? this.user.USER_NAME : "";
   
    this.getWorkProcess();
    this.getShift();
    this.status_list = [{PK: "", TEXT: this.$t('all')}, {PK: "1", TEXT: this.$t('save')}, {PK: "3", TEXT: this.$t('confirm')}, {PK: "4", TEXT: this.$t('prod_in')}, {PK: "2", TEXT: this.$t('cancel')}]

     this.grdHeight11 = this.heightGrdDetail01;
    this.grdHeight12 = this.heightGrdDetail02;
  },

  mounted(){
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail01() {
      return this.windowHeight * 0.3;
    },
    heightGrdDetail02() {
      return this.windowHeight * 0.8;
    },
    heightGrdDetail03() {
      return this.windowHeight * 0.60;
    },
  },

  methods: {

    async createHeader() {
      this.castingHeader = [
        { title: "machine_id", field: "machine_id", alignment: "center" },
        { title: "date_input", field: "date_input",width:200, alignment: "center", },
        { title: "cycle_shot", field: "cycle_shot" },
        { title: "v_1st", field: "v_1st" , format: "###,###,###.###",                              },
        { title: "v_2nd", field: "v_2nd" , format: "###,###,###.###",                              },
        { title: "v_3rd", field: "v_3rd" , format: "###,###,###.###",                              },
        { title: "high_speed_shot", field: "high_speed_shot" , format: "###,###,###.###",          },
        { title: "max_shot_speed", field: "max_shot_speed", format: "###,###,###.###",              },
        { title: "cylinder_press", field: "cylinder_press", format: "###,###,###.###" ,            },
        { title: "cast_press", field: "cast_press", format: "###,###,###.###" ,                    },
        { title: "biscuit_thickness", field: "biscuit_thickness" , format: "###,###,###.###",      },
        { title: "lock_g", field: "lock_g", format: "###,###,###.###",                              },
        { title: "low_speed_time", field: "low_speed_time", format: "###,###,###.###",              },
        { title: "high_speed_shot_time", field: "high_speed_shot_time", format: "###,###,###.###",  },
        { title: "h_speed_rise_up", field: "h_speed_rise_up" , format: "###,###,###.###",          },
        { title: "int_s_p_rise_up", field: "int_s_p_rise_up" , format: "###,###,###.###",          },
        { title: "cycle_time", field: "cycle_time", format: "###,###,###.###",                      },
        { title: "low_speed_stroke", field: "low_speed_stroke", format: "###,###,###.###",          },
        { title: "high_speed_stroke", field: "high_speed_stroke", format: "###,###,###.###",        },
        { title: "total_stroke", field: "total_stroke", format: "###,###,###.###",                  },
        { title: "low_speed_shot", field: "low_speed_shot" , format: "###,###,###.###",            },
        { title: "v_reject", field: "v_reject" },
        { title: "v_start", field: "v_start" }
      ];
     
    }, 
    
    
    onSearch02()
    {
      this.$refs.grdChecking01.loadData();
    },
    onDelete02()
    {
      if (this.$refs.grdChecking01.getSelectRowsData().length == 0) {
            this.$refs.alertDialog.showAlert("warning", "warning", "pls_choose_one_detail_to_delete");
            return;
          }
          else
          {
            this.$refs.refDeleteMapConfirm.dialogIsShow = true;
          } 
      
    },
    
    async onScanPallet(scan_type){
      if (this.txtBuyerBoxwi_noPK == "" && scan_type == '1') {
            this.showNotification(
              "warning",
              this.$t("please_input_buyer_box_wi_no"),
              "",
              4000
            );
          }
       if (this.txtBuyerwi_no == "" && scan_type == '2') {
            this.showNotification(
              "warning",
              this.$t("please_input_item_wi_no"),
              "",
              4000
            );
          }  else {
             this.$refs.grdDetail01.loadData();
            // const res = await this._callProcedure(
            //         "LG_PRO_MEPD050_SCAN_NOCACHE",
            //         [
            //           scan_type,
            //           scan_type == '1' ? this.txtBuyerBoxwi_noPK :  this.txtBuyerwi_no,
            //           this.txtRandPointID
            //         ]
            //       );
            //       if (res.length > 0) {
            //         if (res[0].STATUS == `000`) {                      
            //           this.$refs.grdDetail01.loadData();
            //           this.$refs.grdDetail02.loadData();
            //           this.$refs.grdMapping01.loadData();
                      
            //         } else {
            //           if (res[0].STATUS_NM != null && res[0].STATUS_NM != "") {
            //             this.showNotification(
            //               "danger",
            //               res[0].STATUS_NM,
            //               "",
            //               4000
            //             );
            //           }
            //         }
            //       }
            //       if (scan_type == '1')
            //       {
            //         this.txtBuyerBoxwi_noPK = null;
            //         this.$refs.txtBuyerBoxwi_noPK.focus();  
            //       }
            //       else
            //       {
            //         this.txtBuyerwi_no = null;
            //         this.$refs.txtBuyerwi_no.focus();  
            //       }
                  
          }
                  

      // await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD050_SCAN_NOCACHE", para: [this.txtBuyerBoxwi_noPK]}, "update", false).then((res) => {
      //   if(res.length){
      //     this.palletPK = res[0].TLG_PA_PACKAGES_PK;
      //     this.palletNo = res[0].ITEM_BC;
      //     this.status = res[0].STATUS;
      //     this.itemInfo = res[0].ITEM_INFO;
      //     this.sopoNo = res[0].PO_NO;
      //     this.empPK = res[0].VALIDATE_EMP_PK;
      //     this.empName = res[0].VALIDATE_EMP_NM;
      //     this.$refs.grdDetail01.Clear();
      //     this.$refs.grdMapping01.loadData();
      //   }
      //   else{
      //     this.showNotification("danger", this.$t("warning"), this.txtBuyerBoxwi_noPK + " - " + this.$t("buyer_pallet_wi_no_is_not_available"), 100);
      //   }
      // });
      // this.txtBuyerBoxwi_noPK = null;
      // this.$refs.txtBuyerBoxwi_noPK.focus();
    },

    onAfterLoadMapping01(){    
    },

    onCellClickGrdSearch(_event){
      if(_event.data){
        let oldLine = this.selectedLine;
        let oldfrom_date = this.from_date;
       
            this.from_date = _event.data.FROM_TIME;
            this.to_date = _event.data.TO_TIME;
            this.from_shot = _event.data.START_SHOT;
            this.to_shot = _event.data.END_SHOT;
            this.selectedLine = Number(_event.data.LINE_ID);          
      
        if (oldLine != this.selectedLine || oldfrom_date != this.from_date )
        {
          this.loadCasting();
          // if (this._hasValue(this.from_date) && this._hasValue(this.to_date))
          // {
          //   this.loadCasting();
          // }
          // else
          // {
          //   this.$refs.grdCasting.Clear();
          // }
          
        }
      }
    },


    onAfterLoad()
    {
      // this.$refs.grdCasting.Clear();
      // let reResearch = 0;
      // let lstData = this.$refs.grdDetail01.getDataSource();
      // for (let i = 0; i<lstData.length; i++ )
      // {
      //   if (lstData[i].CASTING_YN == 1)
      //   {
      //     reResearch = 1;
      //     this.from_date = lstData[i].FROM_TIME;
      //     this.to_date = lstData[i].TO_TIME;
      //     this.selectedLine = Number(lstData[i].LINE_ID);
      //     break;
      //   }
      // }
      // this.grdHeight11 = this.grdHeight00 +  lstData.length * this.rowHeight00;  
      // if (reResearch == 1)
      // {
      //   //this.$refs.grdCasting.loadData();
      //   this.loadCasting();
      // }
          
    },

     async loadCasting()
    {
      // const dso = {
      //   type: "process",
      //   updpro: "mes_sel_meca010_casting_toyo",
      //   para: [this.from_date, this.to_date, this.selectedLine],
      // };
      // let result = await this._dsoCall(dso, 'select', false, true, "Y");
      let result = await this._callProcedure("mes_sel_mepd080_casting_toyo", [this.from_date, this.to_date, this.from_shot, this.to_shot, this.selectedLine], "Y");
      if (result) {  
          this.$refs.grdCasting.setDataSource(result);                    
      }       
    },
   
    onNew()
    {
      this.$refs.grdDetail01.Clear();
      this.$refs.grdDetail02.Clear();
      this.$refs.grdMapping01.Clear();
    },

    callBackEmployee(data){
      this.empPK = data.PK;
      this.empName = data.FULL_NAME;
    },

    async getWorkProcess(){
       let workProcessData = await this._callProcedure("GSF20_LG_SEL_WORK_PROCESS_01");
       this.process_list=workProcessData
     //  this.selected_process.unshift({ PK:'', TEXT:this.$t("select_all") });
       this.selected_process=workProcessData[0].PK 
       this.getLine(workProcessData[0].PK)
    },

    async getLine(process_pk){
       let lineData = await this._callProcedure("GSF20_LG_SEL_LINE_BY_WP",[process_pk]);
       
       this.set_line_list=[...lineData];
       this.selected_set_line=this.set_line_list[0].PK;
       this.line_list=[...lineData];
       this.line_list.unshift({ PK:'', TEXT:this.$t("select_all") });
       this.selected_line=this.line_list[0].PK;
       
    },
      async getShift(){
       let shiftData = await this._callProcedure("GSF20_LG_SYS_SEL_WORKSHIFT");         
       this.set_shift_list=[...shiftData];
       this.shift_list=shiftData;
       this.shift_list.unshift({ CODE:'', TEXT:this.$t("select_all") });
       this.selected_shift=shiftData[0].CODE;
    },

    async onCellClickMaster({ column, data, rowIndex, rowType }) {
      this.txtBuyerBoxwi_noPK = data.TLG_PRO_DAILY_INPUT_wi_no_PK;
      this.onScanPallet("1");
    },
  },
};
</script>