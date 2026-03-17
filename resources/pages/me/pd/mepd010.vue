<template>
  <v-container fluid class="px-0 pt-0">
    <v-row align="center" justify="space-between" no-gutters v-show="true">
      <v-col md="12" class="pa-1 py-0">
        <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
          <v-row align="center" justify="space-between" no-gutters class="py-1">
            <v-col md="2" class="px-2 py-1">
              <BaseSelect item-value="PK" item-text="TEXT" :label="$t('work_process')" :lstData="dataList.lstWP" v-model="modelSearch.P_TLG_PB_WORK_PROCESS_PK" > </BaseSelect>
            </v-col>
            <v-col md="2" class="px-2 py-1">
              <BaseSelect item-value="PK" item-text="TEXT" :label="$t('line')" :lstData="dataList.lstLine" v-model="modelSearch.P_TLG_PB_LINE_PK" :text_all="$t('all')"> </BaseSelect>
            </v-col>
            <v-col md="3" class="px-2 py-1">
              <v-row>
                <v-col md="6" class="px-2 py-1">
                  <BaseDatePicker :label="$t('wi_date_from')" v-model="modelSearch.P_WORK_DATE_FROM" default />
                </v-col>
                <v-col md="6" class="px-2 py-1">
                  <BaseDatePicker :label="$t('wi_date_to')" v-model="modelSearch.P_WORK_DATE_TO" default />
                </v-col>
              </v-row>
            </v-col>  
            
            <v-col md="1" class="px-2 py-1">
              <BaseSelect item-value="CODE" item-text="CODE_NM" :label="$t('work_shift')" :lstData="dataList.lstWorkShift" v-model="modelSearch.P_WORK_SHIFT" :text_all="$t('all')"/>
            </v-col>     
            <v-col md="2" class="px-2 py-1">
              <BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM"/>
            </v-col>
            <v-col md="1" class="px-2 py-1">
              <BaseInput :label="$t('mold')" v-model="modelSearch.P_MOLD_ID"/>
            </v-col>      
            <v-col md="1" class="px-2 py-1" align="right">
              <v-row justify="end" class="mr-1">
                <BaseButton
                  icon_type="search"
                  :btn_text="$t('search')"
                  :disabled="isProcessing"
                  @onclick="onSearch('grdDetail01')"
                />
              </v-row>
            </v-col>
          </v-row>
          
          <v-row align="center" justify="space-between" no-gutters class="py-1">
            <v-col md="12" class="py-1">
              <DataGridView
                column-resizing-mode="widget"
                ref="grdDetail01"
                sel_procedure="MES_SEL_MEPD010_01_NOCACHE"
                upd_procedure=""
                select_mode="Single"
                :auto_load="false"
                :max_height="heightGrdUser"
                @cellClick="onCellCickgrdDetail01"
                :filter_paras="[
                    modelSearch.P_TLG_PB_WORK_PROCESS_PK,
                    modelSearch.P_TLG_PB_LINE_PK,
                    modelSearch.P_WORK_DATE_FROM,
                    modelSearch.P_WORK_DATE_TO,
                    modelSearch.P_WORK_SHIFT,
                    modelSearch.P_ITEM_CODE,
                    modelSearch.P_MOLD_ID,
                  ]"
                :update_paras="[]"
                :header="dataList.headerGrid11" 
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <confirm-dialog
      ref="confirmDialog"
      @onConfirm="onClickButton('btnAgreeCF')"
    ></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
  
</template> 

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,

  },

  data: () => ({

    dataList: {
      lstLine: [],
      lstWorkShift: [],
      lstCavity: [],
      lstYesNo: [],  
      lstWP: [],
      headerGrid11: []   
    },
    
    lstHeader01: [],
    lstCompany: [],
  
    modelSearch:{
      P_TLG_PB_WORK_PROCESS_PK: '',
      P_TLG_PB_LINE_PK: '',
      P_WI_NO: '',
      P_WORK_DATE_FROM: '',
      P_WORK_DATE_TO: '',
      P_WORK_SHIFT: '',
      P_ITEM_CODE: '',
      P_MOLD_ID: '',
      P_GENERATED_YN: ''
      
    },

  
    cboCompany: "",

    isVisible: true,

    txtRefresh: 0,
  }),

  mounted() {
    this.onResize();
  },

  created() {
    /*TODO: */
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.getListCodes();
    this.initView();
    this.modelSearch.P_WORK_DATE_FROM = this._plusdate(new Date(),"","d",-6);
    //this.modelSearch.P_WORK_DATE_FROM = this.modelSearch.P_WORK_DATE_FROM.
    //this.dataList.lstYesNo = [{PK: '', TEXT: this.$t('all')}, {PK: 'Y', TEXT: this.$t('yes')}, {PK: 'N', TEXT: this.$t('no')}]    
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() {
      return this.windowHeight * 0.7;
    },

    heightGrdMapp() {
      return this.windowHeight * 0.65;
    },
    heightLeft() {
      return this.windowHeight * 0.85;
    },
  },

  watch: {
    "modelSearch.P_TLG_PB_WORK_PROCESS_PK"(val)
    {
      if (val == 53)
      {
        this.isVisible = true;
      }
      else
      {
        this.isVisible = false;
      }
      this.getListLine();
    }
  },
  methods: {
    initView() {
        this.dataList.headerGrid11 = [              
            {dataField: 'LINE_NAME',caption: this.$t('line_name'), allowEditing: false, width: 150 },   
            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, width: 300 },   
            {dataField: 'MOLD_CODE',caption: this.$t('mold_code'), allowEditing: false, width: 100, visible: this.isVisible },  
            {dataField: 'WORK_SHIFT',caption: this.$t('work_shift'), allowEditing: false, width: 80, fixed: true },         
            {dataField: 'ZZZ',caption: '-', allowEditing: false },                                                             
          ];                           
    },

    processHeader(id) {      
        this.dataList.headerGrid11 = [
            {dataField: 'LINE_NAME',caption: this.$t('line_name'), allowEditing: false, width: 150, allowMerge: true },   
            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, width: 300, allowMerge: true},   
            {dataField: 'MOLD_CODE',caption: this.$t('mold_code'), allowEditing: false, width: 100, allowMerge: true, visible: this.isVisible},  
            {dataField: 'WORK_SHIFT',caption: this.$t('work_shift'), allowEditing: false, width: 80, fixed: true },                  
        ];

        let fieldCaption1 = "";                
        let dataField = "";
        let fieldWidth = 85;                

        for (let i = 0; i< this.lstHeader01.length; i++)
        {
                              
            fieldCaption1 = this.lstHeader01[i]['FIELD_CAPTION1'];            
            dataField = this.lstHeader01[i]['FIELD_NAME'];

            if (this._hasValue(fieldCaption1))
            {
              this.dataList.headerGrid11.push(this.pushColumn(dataField, fieldCaption1,  fieldWidth, 0));                                                                            
            }
            
        }
      this.dataList.headerGrid11.push(this.pushColumn("ZZZ", '-',  '-', fieldWidth, -1));   

      this.$refs.grdDetail01.reRender();
      this.$refs.grdDetail01.loadData();
      
    },   
    pushColumn(fieldName, fieldCaption1, fieldWidth, isNumber) {
        let col;
        col = {dataField: fieldName,caption: fieldCaption1, allowEditing: false, formatFloat: isNumber, width: fieldWidth  };      
        return col;
    },  

    onCellCickgrdDetail01(e) {
     
    },

    //============================================
    onSearch(pos) {
      switch (pos) {
        case "grdDetail01":
          this.getHeader01();
          //this.$refs.grdDetail01.loadData();
          break;       
      }
    },

    async getHeader01(obj) {

        const  dso = {
          type: "process",
          updpro: "MES_PRO_MEPD010_01",
          para: [this.modelSearch.P_WORK_DATE_FROM, this.modelSearch.P_WORK_DATE_TO]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }

    },  

    //==================================================
  
    onClickButton(obj) {
      switch (obj) {  

        case "btnPrint":
          this.objClick = "btnPrint";
          if (this.$refs.grdDetail02.getSelectRowsData().length == 0) {
            this.$refs.alertDialog.showAlert("warning", "Error", "pls_choose_one_detail_to_print");
            return;
          }
          else
          {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_print_label"));
          }          
          break;
        
        case "btnAgreeCF":
          if (this.objClick == "btnPrint")
          {
            this.onPrint();          
          }                        
          break;
      }
    },

    //============================================
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.lstCompany.length > 0) {
        this.cboCompany = this.lstCompany[0]["PK"];
      }
    },

    async getListCodes() {
      const dso1 = {
        type: "list",
        selpro: "GSF20_LG_SYS_SEL_WORKSHIFT",
      };
      this.dataList.lstWorkShift = await this._dsoCall(dso1, "select", false);

      // const dso2 = {
      //   type: "list",
      //   selpro: "GSF20_LG_SEL_LINE_BY_WP",
      //   para: ['53'],
      // };
      // this.dataList.lstLine = await this._dsoCall(dso2, "select", false);
      // this.dataList.lstLine.unshift({PK: '', TEXT: this.$t('all')});
      
      const dso3 = {
        type: "list",
        selpro: "GSF20_LG_SEL_WORK_PROCESS_01",
      };
      this.dataList.lstWP = await this._dsoCall(dso3, "select", false);     
    },

    async getListLine() {
      const dso2 = {
        type: "list",
        selpro: "GSF20_LG_SEL_LINE_BY_WP",
        para: [this.modelSearch.P_TLG_PB_WORK_PROCESS_PK],
      };
      this.dataList.lstLine = await this._dsoCall(dso2, "select", false);
    },


    onPrint()
    {
        let lstPK = "";
        let arrRowSelected =  this.$refs.grdDetail02.getSelectRowsData();
        for(let i = 0; i < arrRowSelected.length; i++){
          lstPK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
        }
        alert(lstPK);
        //MES_RPT_MEPD020_02_NOCACHE('109,110,111', 'ENG', 'vng-213', :rtn);
    }

  },
};
</script>
