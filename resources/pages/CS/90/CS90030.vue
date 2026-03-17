<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1">    
        <v-row no-gutters>
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>     
              <v-row align="center" justify="space-between">                  
                <v-col md="2"  class="pt-3">
                    <date-picker
                            :inputValue="P_SHOW_DATE" 
                            :label="$t('date')"
                            @returnValue="P_SHOW_DATE = $event"                                       
                            placeholder=" "
                            outlined
                    ></date-picker>                                               
                </v-col>
                <v-col md="10"  class="pt-3">
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        
        <v-row no-gutters class="pt-3">
          <v-col md="7">           
            <v-card class="pa-2 py-0 rounded" outlined tile>     
                  <v-row align="center" justify="space-between"> 
                     <v-col md="12"  class="pt-3">
                         <h4 class="base-label-title" align="center" >{{ $t('erp_wms') }}</h4>
                     </v-col>
                  </v-row>                 
                  <v-row align="center" justify="space-between"> 
                    <v-col md="1"  class="pt-3">
                    </v-col>  
                    <v-col md="1"  class="pt-3">
                      <BaseCardLabel :title="$t('in')" :color="'#999999'" :titleColor="'#FFFFFF'" />
                    </v-col>                         
                    <v-col md="3" class="pt-3">
                      <BaseCardLabel :title="$t('ro')" :value="modelShow1.L_NUM_OF_RO" :color="'#0B5394'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel('L_NUM_OF_RO')" />                                  
                    </v-col>                                       
                    <v-col md="3" class="pt-3">
                      <BaseCardLabel :title="$t('ri')" :value="modelShow1.L_NUM_OF_RI" :color="'#3D85C6'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel('L_NUM_OF_RI')" /> 
                    </v-col>  
                    <v-col md="3" class="pt-3">
                      <BaseCardLabel :title="$t('rr')" :value="modelShow1.L_NUM_OF_RR" :color="'#3D85C6'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel('L_NUM_OF_RR')" /> 
                    </v-col>                      
                    <v-col md="1" class="pt-3" align="right" justify="space-between">                                                                                                
                    </v-col>                                                                       
                  </v-row>
                   <v-row align="center" justify="space-between"> 
                    <v-col md="1"  class="pt-3">
                    </v-col>  
                    <v-col md="1"  class="pt-3">
                      <BaseCardLabel :title="$t('out')" :color="'#999999'" :titleColor="'#FFFFFF'" />
                    </v-col>                         
                    <v-col md="3" class="pt-3">
                      <BaseCardLabel :title="$t('do')" :value="modelShow1.L_NUM_OF_DO" :color="'#0B5394'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel('L_NUM_OF_DO')" />                                  
                    </v-col>                                       
                    <v-col md="3" class="pt-3">
                      <BaseCardLabel :title="$t('di')" :value="modelShow1.L_NUM_OF_DI" :color="'#3D85C6'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel('L_NUM_OF_DI')" /> 
                    </v-col>  
                    <v-col md="3" class="pt-3">
                      <BaseCardLabel :title="$t('dr')" :value="modelShow1.L_NUM_OF_DR" :color="'#3D85C6'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel('L_NUM_OF_DR')" /> 
                    </v-col>                      
                    <v-col md="1" class="pt-3" align="right" justify="space-between">                                                                                                
                    </v-col>                                                                 
                  </v-row>
            </v-card>                                                    
          </v-col>
          <v-col md="5">  
            <v-card class="pa-2 py-0 rounded" outlined tile> 
                  <v-row align="center" justify="space-between"> 
                     <v-col md="12"  class="pt-3">
                         <h4 class="base-label-title" align="center" >{{ $t('wms_wcs') }}</h4>
                     </v-col>
                  </v-row>                       
                  <v-row align="center" justify="space-between"> 
                    <v-col md="1"  class="pt-3">
                    </v-col>  
                    <v-col md="2"  class="pt-3">
                      <BaseCardLabel :title="$t('in')" :color="'#999999'" :titleColor="'#FFFFFF'" />
                    </v-col>                         
                    <v-col md="4" class="pt-3">
                      <BaseCardLabel :title="$t('ri')" :value="modelShow2.L_NUM_OF_RI" :color="'#0B5394'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel2('L_NUM_OF_RI2')" />                                  
                    </v-col>                                       
                    <v-col md="4" class="pt-3">
                      <BaseCardLabel :title="$t('rr')" :value="modelShow2.L_NUM_OF_RR" :color="'#3D85C6'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel2('L_NUM_OF_RR2')" /> 
                    </v-col>                                       
                    <v-col md="1" class="pt-3" align="right" justify="space-between">                                                                                                
                    </v-col>                                                                       
                  </v-row>
                  <v-row align="center" justify="space-between"> 
                    <v-col md="1"  class="pt-3">
                    </v-col>  
                    <v-col md="2"  class="pt-3">
                      <BaseCardLabel :title="$t('out')" :color="'#999999'" :titleColor="'#FFFFFF'" />
                    </v-col>                         
                    <v-col md="4" class="pt-3">
                      <BaseCardLabel :title="$t('di')" :value="modelShow2.L_NUM_OF_DI" :color="'#0B5394'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel2('L_NUM_OF_DI2')" />                                  
                    </v-col>                                       
                    <v-col md="4" class="pt-3">
                      <BaseCardLabel :title="$t('dr')" :value="modelShow2.L_NUM_OF_DR" :color="'#3D85C6'" :titleColor="'#FFFFFF'" :valueColor="'#FFFFFF'"  @dbclick="onClickLabel2('L_NUM_OF_DR2')" /> 
                    </v-col>                                       
                    <v-col md="1" class="pt-3" align="right" justify="space-between">                                                                                                
                    </v-col>                                                                       
                  </v-row>
            </v-card>                                                     
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
    
    <form-detail01 ref="refFormDetail01" />
    <form-detail02 ref="refFormDetail02" />
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import FormDetail01 from "@/pages/CS/90/CS90030_POP01";
import FormDetail02 from "@/pages/CS/90/CS90030_POP02";


export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    ConfirmDialog,
    AlertDialog,
    FormDetail01,
    FormDetail02
  },
  data: () => ({
    dataList: {
    
    },   
    P_SHOW_DATE: "",
       
    modelShow1:{
      L_NUM_OF_RO:"",
      L_NUM_OF_RI:"",
      L_NUM_OF_RR:"",
      L_NUM_OF_DO:"",
      L_NUM_OF_DI:"",
      L_NUM_OF_DR:""
    },
    modelShow2:{
      L_NUM_OF_RI:"",
      L_NUM_OF_RR:"",
      L_NUM_OF_DI:"",
      L_NUM_OF_DR:""     
    },

    objClick: "",
  
  }),
  created() {
  this.CW_SEL_CS90030_0([
            this.P_SHOW_DATE
          ]);
   this.CW_SEL_CS90030_1([
            this.P_SHOW_DATE
          ]);        
  },


  watch: { 
    P_SHOW_DATE(val)
    {
       this.onChangeField('viewDataByDate');
    }
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    }
  },
  methods: {


    onClickLabel(obj){
      let activeTabIndex = -1;
      switch(obj){
        case 'L_NUM_OF_RO':
          activeTabIndex = 0;         
          break;  
        case 'L_NUM_OF_RI':
          activeTabIndex = 1;    
          break; 
        case 'L_NUM_OF_RR':
          activeTabIndex = 2;    
          break;  
        case 'L_NUM_OF_DO':
          activeTabIndex = 3;         
          break;  
        case 'L_NUM_OF_DI':
          activeTabIndex = 4;    
          break; 
        case 'L_NUM_OF_DR':
          activeTabIndex = 5;    
          break;                    
      }
      this.$refs.refFormDetail01.activeTabIndex = activeTabIndex;
      this.$refs.refFormDetail01.P_SHOW_DATE = this.P_SHOW_DATE;
      this.$refs.refFormDetail01.dialogIsShow = true;
    },
    onClickLabel2(obj){
      let activeTabIndex = -1;
      switch(obj){
        case 'L_NUM_OF_RI2':
          activeTabIndex = 0;         
          break;  
        case 'L_NUM_OF_RR2':
          activeTabIndex = 1;    
          break; 
        case 'L_NUM_OF_DI2':
          activeTabIndex = 2;    
          break;  
        case 'L_NUM_OF_DR2':
          activeTabIndex = 3;         
          break;               
      }
      this.$refs.refFormDetail02.activeTabIndex = activeTabIndex;
      this.$refs.refFormDetail02.P_SHOW_DATE = this.P_SHOW_DATE;
      this.$refs.refFormDetail02.dialogIsShow = true;
    },

    onChangeField(obj) {
      switch (obj) {          
        case "viewDataByDate":
          this.CW_SEL_CS90030_0([
            this.P_SHOW_DATE
          ]);
          this.CW_SEL_CS90030_1([
            this.P_SHOW_DATE
          ]);
        break;

      }
    },

    
  /*NOTE: */
    async CW_SEL_CS90030_0(_param) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS90030_0",
        para: _param,
      };
      let rData = await this._dsoCall(dso, "select", false);
      if (rData.length > 0) {
        this.modelShow1.L_NUM_OF_RO = rData[0]["L_NUM_OF_RO"];       
        this.modelShow1.L_NUM_OF_RI = rData[0]["L_NUM_OF_RI"]; 
        this.modelShow1.L_NUM_OF_RR = rData[0]["L_NUM_OF_RR"]; 
        this.modelShow1.L_NUM_OF_DO = rData[0]["L_NUM_OF_DO"];       
        this.modelShow1.L_NUM_OF_DI = rData[0]["L_NUM_OF_DI"]; 
        this.modelShow1.L_NUM_OF_DR = rData[0]["L_NUM_OF_DR"];       
      }    
      //this.$refs.grdDetail01.reRender(); 
    },   
    async CW_SEL_CS90030_1(_param) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS90030_1",
        para: _param,
      };
      let rData = await this._dsoCall(dso, "select", false);
      if (rData.length > 0) {  
        this.modelShow2.L_NUM_OF_RI = rData[0]["L_NUM_OF_RI"]; 
        this.modelShow2.L_NUM_OF_RR = rData[0]["L_NUM_OF_RR"];   
        this.modelShow2.L_NUM_OF_DI = rData[0]["L_NUM_OF_DI"]; 
        this.modelShow2.L_NUM_OF_DR = rData[0]["L_NUM_OF_DR"];       
      }    
      //this.$refs.grdDetail01.reRender(); 
    },   
  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
