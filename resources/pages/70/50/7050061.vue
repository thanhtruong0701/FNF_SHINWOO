<template>
    <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
        <v-col md="3">
            <BaseSelect
            :label="$t('ware_house')"
            v-model="F_WARE_HOUSE"
            :lstData="lstWareHouse"
            item-text="NAME"
            item-value="PK"
            :text_all="$t('all')"
          />
        </v-col>
        <v-col md="2">
            <BaseDatePicker today v-model="F_DATE" :label="$t('date')" />
        </v-col>
        <v-col md="3">
            <BaseInput v-model="F_RANK_COUNT" :label="$t('ranking_count')" />
        </v-col>
        <v-spacer></v-spacer>
       
           
        
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
                <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="$refs.grdMaster.exportToExcelDefault()" />
        
      
    </v-row>
    <v-row class="pt-1" dense>
        <v-col cols="12">
              <DataGridView
               
                ref="grdMaster"
                sel_procedure="LG_SEL_PU7050061_1"
                :auto_load="false"
                :per_height="100"
                :filter_paras="[
                  F_WARE_HOUSE,
                  F_DATE,
                  F_RANK_COUNT,
                ]"
                
                :header="[
                  {
                    dataField: 'RANK_DE',
                    caption: this.$t('rank'),
                    allowEditing: false,
                  },
                  {
                    caption: this.$t('type_10'),
                    columns: [
                        {
                          dataField: 'ITEM_10',
                          caption: this.$t('item_name'),
                          allowEditing: false,
                          width: this.width_item,
                          bgColor: function(value, e){
                            let l_cur_stock= e.data.QTY_10;

                            let l_safety_stock= e.data.SAFE_QTY_10;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        },
                        {
                          dataField: 'QTY_10',
                          caption: this.$t('current_stock'),
                          allowEditing: false,
                          bgColor: function(value,e){
                             let l_cur_stock= e.data.QTY_10;

                            let l_safety_stock= e.data.SAFE_QTY_10;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        },
                        {
                          dataField: 'SAFE_QTY_10',
                          caption: this.$t('safety_stock'),
                          allowEditing: false,
                          
                          bgColor: function(value,e){
                             let l_cur_stock= e.data.QTY_10;

                            let l_safety_stock= e.data.SAFE_QTY_10;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        }

                    ]
                  },
                  {
                    caption: this.$t('type_20'),
                    columns: [
                        {
                          dataField: 'ITEM_20',
                          caption: this.$t('item_name'),
                          allowEditing: false,
                          width: this.width_item,
                          bgColor: function(value,e){
                             let l_cur_stock= e.data.QTY_20;

                            let l_safety_stock= e.data.SAFE_QTY_20;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        },
                        {
                          dataField: 'QTY_20',
                          caption: this.$t('current_stock'),
                          allowEditing: false,
                           bgColor: function(value,e){
                             let l_cur_stock= e.data.QTY_20;

                            let l_safety_stock= e.data.SAFE_QTY_20;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        },
                        {
                          dataField: 'SAFE_QTY_20',
                          caption: this.$t('safety_stock'),
                          allowEditing: false,
                           bgColor: function(value,e){
                             let l_cur_stock= e.data.QTY_20;

                            let l_safety_stock= e.data.SAFE_QTY_20;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        }

                    ]
                  },
                  {
                    caption: this.$t('type_30'),
                    columns: [
                        {
                          dataField: 'ITEM_30',
                          caption: this.$t('item_name'),
                          allowEditing: false,
                          width: this.width_item,
                           bgColor: function(value,e){
                             let l_cur_stock= e.data.QTY_30;

                            let l_safety_stock= e.data.SAFE_QTY_30;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        },
                        {
                          dataField: 'QTY_30',
                          caption: this.$t('current_stock'),
                          allowEditing: false,
                          bgColor: function(value,e){
                             let l_cur_stock= e.data.QTY_30;

                            let l_safety_stock= e.data.SAFE_QTY_30;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        },
                        {
                          dataField: 'SAFE_QTY_30',
                          caption: this.$t('safety_stock'),
                          allowEditing: false,
                          bgColor: function(value,e){
                             let l_cur_stock= e.data.QTY_30;

                            let l_safety_stock= e.data.SAFE_QTY_30;
                            {
                            if(l_cur_stock<=l_safety_stock && l_cur_stock >= (l_safety_stock *0.8) ){
                              return 'ffffcc';
                            }
                              
                            else if(l_cur_stock<l_safety_stock*0.8)
                              return 'f55b5c';
                            }

                            return 'FFFFFF';
                          }
                        }
                    ]
                  }] "
              />
            </v-col>
    </v-row>
    </v-container>
</template>
<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
   
  },
  data: () => ({
    seft: this,
    headers:[],
    F_WARE_HOUSE: "",
    F_DATE: "",
    F_RANK_COUNT: 170 ,


    lstWareHouse:[],
    width_item: 250,

    
  }),
  created() {
    
  },
  watch: {
    
  },
  mounted() {    
    
     this.getListWareHouse();

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
     
  },
  methods: {

    async getListWareHouse() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_PU7050061_WH",
        para: [this.user.PK] 
      };
      this.lstWareHouse = await this._dsoCall(dso, "select", false);      
      if (this.lstWareHouse.length > 0) {
        this.F_WARE_HOUSE = this.lstWareHouse[0].PK;
      }
    },
    
    
  

  },
}
</script>
